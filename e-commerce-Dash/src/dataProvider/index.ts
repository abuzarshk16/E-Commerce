import { DataProvider } from 'react-admin';
import { getAuthHeaders, fetchWithRefresh } from '../auth';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3007/v1';

const resourcePath: Record<string, string> = {
  categories: 'category/admin',
  banners: 'banner/admin',
  subcategories: 'subcategory/admin',
  products: 'products/admin',
  orders: 'order/admin',
  users: 'user',
};

const getPath = (resource: string) => resourcePath[resource] || resource;

const getImageURLs = (value: unknown): string[] => {
  if (Array.isArray(value)) return value.filter((url): url is string => typeof url === "string");
  if (typeof value !== "string" || !value) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed)
      ? parsed.filter((url): url is string => typeof url === "string")
      : [];
  } catch {
    return [value];
  }
};

const isFile = (value: unknown): value is File =>
  typeof File !== "undefined" && value instanceof File;

const imageInputItems = (value: unknown): any[] =>
  Array.isArray(value) ? value : value && typeof value === "object" ? [value] : [];

const getRawFiles = (value: unknown): File[] =>
  imageInputItems(value)
    .map(item => (isFile(item) ? item : item?.rawFile))
    .filter(isFile);

const toId = (record: any, resource: string) => {
  if (!record) return record;
  const { _id, ...rest } = record;
  const result = { id: _id || record.id, ...rest };
  if (resource === "products") {
    result.images = getImageURLs(record.imageURLs).map((src, index) => ({
      src,
      title: `Product image ${index + 1}`,
    }));
  }
  if (resource === "categories" || resource === "banners") {
    result.image = record.imageURL
      ? { src: record.imageURL, title: record.en_name || record.name || "Image" }
      : null;
  }
  return result;
};

const prepareWriteData = (resource: string, data: any) => {
  const prepared = { ...data };
  const uploadFiles: { field: string; file: File }[] = [];

  if (resource === "products" && Object.prototype.hasOwnProperty.call(data, "images")) {
    const items = imageInputItems(data.images);
    uploadFiles.push(
      ...getRawFiles(data.images).map(file => ({ field: "images", file })),
    );
    prepared.imageURLs = JSON.stringify(
      items
        .filter(item => !getRawFiles(item).length && typeof item?.src === "string")
        .map(item => item.src as string),
    );
    delete prepared.images;
  }

  if (
    (resource === "categories" || resource === "banners") &&
    Object.prototype.hasOwnProperty.call(data, "image")
  ) {
    const items = imageInputItems(data.image);
    uploadFiles.push(
      ...getRawFiles(data.image).map(file => ({ field: "image", file })),
    );
    if (!uploadFiles.some(upload => upload.field === "image")) {
      prepared.imageURL = typeof items[0]?.src === "string" ? items[0].src : "";
    } else {
      delete prepared.imageURL;
    }
    delete prepared.image;
  }

  return { prepared, uploadFiles };
};

const createBody = (resource: string, data: any) => {
  const { prepared, uploadFiles } = prepareWriteData(resource, data);
  if (uploadFiles.length === 0) {
    return {
      body: JSON.stringify(prepared),
      headers: { ...getAuthHeaders(), "Content-Type": "application/json" },
    };
  }

  const body = new FormData();
  for (const [key, value] of Object.entries(prepared)) {
    if (value === undefined || value === null) continue;
    body.append(key, Array.isArray(value) ? JSON.stringify(value) : String(value));
  }
  for (const { field, file } of uploadFiles) {
    body.append(field, file, file.name);
  }
  return { body, headers: getAuthHeaders() };
};

const handleRes = async (res: Response) => {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const err = new Error(body.message || `HTTP ${res.status}`) as any;
    err.status = res.status;
    throw err;
  }
  return res.json();
};

const extractList = (data: any, resource: string) => {
  if (!data) return { records: [], total: 0 };
  if (Array.isArray(data)) return { records: data, total: data.length };
  if (data.products) return { records: data.products, total: data.total ?? data.products.length };
  if (data.orders) return { records: data.orders, total: data.total ?? data.orders.length };
  if (data[resource]) return { records: data[resource], total: data.total ?? data[resource].length };
  return { records: [], total: 0 };
};

const createProvider = (): DataProvider => ({
  getList: async (resource, params) => {
    const { page = 1, perPage = 10 } = params.pagination || {};
    const { field, order } = params.sort || {};

    const qs = new URLSearchParams();
    qs.set('page', String(page));
    qs.set('limit', String(perPage));
    if (field && order) {
      qs.set('sort', `${field}_${order.toLowerCase()}`);
    }
    if (params.filter) {
      for (const [k, v] of Object.entries(params.filter)) {
        if (v !== undefined && v !== '' && v !== null) {
          qs.set(k, String(v));
        }
      }
    }

    const url = `${API_URL}/${getPath(resource)}?${qs}`;
    const json = await handleRes(await fetchWithRefresh(url));
    const { records, total } = extractList(json.data, resource);
    return { data: records.map((record: any) => toId(record, resource)), total };
  },

  getOne: async (resource, params) => {
    const url = `${API_URL}/${getPath(resource)}/${params.id}`;
    const json = await handleRes(await fetchWithRefresh(url));
    return { data: toId(json.data, resource) };
  },

  getMany: async (resource, params) => {
    const results = await Promise.all(
      params.ids.map(id =>
        fetchWithRefresh(`${API_URL}/${getPath(resource)}/${id}`).then(handleRes)
      )
    );
    return { data: results.map(r => toId(r.data, resource)) };
  },

  getManyReference: async (resource, params) => {
    const { page = 1, perPage = 10 } = params.pagination || {};
    const qs = new URLSearchParams();
    qs.set('page', String(page));
    qs.set('limit', String(perPage));
    if (params.target && params.id) {
      qs.set(params.target, String(params.id));
    }
    const url = `${API_URL}/${getPath(resource)}?${qs}`;
    const json = await handleRes(await fetchWithRefresh(url));
    const { records, total } = extractList(json.data, resource);
    return { data: records.map((record: any) => toId(record, resource)), total };
  },

  create: async (resource, params) => {
    const { body, headers } = createBody(resource, params.data);
    const url = `${API_URL}/${getPath(resource)}`;
    const json = await handleRes(
      await fetchWithRefresh(url, { method: 'POST', headers, body })
    );
    return { data: toId(json.data, resource) };
  },

  update: async (resource, params) => {
    const { id, ...data } = params.data;
    const { body, headers } = createBody(resource, data);
    const method = resource === 'orders' ? 'PATCH' : 'PUT';
    const url = `${API_URL}/${getPath(resource)}/${params.id}`;
    const json = await handleRes(
      await fetchWithRefresh(url, { method, headers, body })
    );
    return { data: toId(json.data, resource) };
  },

  delete: async (resource, params) => {
    const url = `${API_URL}/${getPath(resource)}/${params.id}`;
    await fetchWithRefresh(url, { method: 'DELETE', headers: getAuthHeaders() });
    return { data: { id: params.id } as any };
  },

  deleteMany: async (resource, params) => {
    await Promise.all(
      params.ids.map(id =>
        fetchWithRefresh(`${API_URL}/${getPath(resource)}/${id}`, {
          method: 'DELETE',
          headers: getAuthHeaders(),
        })
      )
    );
    return { data: params.ids };
  },

  updateMany: async (resource, params) => {
    await Promise.all(
      params.ids.map(id =>
        fetchWithRefresh(`${API_URL}/${getPath(resource)}/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
          body: JSON.stringify(params.data),
        })
      )
    );
    return { data: params.ids };
  },
});

const defaultProvider = createProvider();

export default (_type?: string) => defaultProvider;
