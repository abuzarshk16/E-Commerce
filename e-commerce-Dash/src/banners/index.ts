import BannerCreate from "./BannerCreate";
import BannerEdit from "./BannerEdit";
import BannerList from "./BannerList";

export default {
  list: BannerList,
  create: BannerCreate,
  edit: BannerEdit,
  recordRepresentation: (record: { name?: string }) => record?.name || "",
};
