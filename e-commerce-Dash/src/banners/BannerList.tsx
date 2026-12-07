import {
  BooleanField,
  Datagrid,
  DeleteButton,
  EditButton,
  ImageField,
  List,
  NumberField,
  TextField,
  TopToolbar,
  CreateButton,
} from "react-admin";

const BannerListActions = () => (
  <TopToolbar>
    <CreateButton />
  </TopToolbar>
);

const BannerList = () => (
  <List actions={<BannerListActions />} sort={{ field: "sortOrder", order: "ASC" }}>
    <Datagrid rowClick="edit">
      <ImageField source="imageURL" />
      <TextField source="name" />
      <TextField source="altText" />
      <NumberField source="sortOrder" />
      <BooleanField source="isActive" />
      <EditButton />
      <DeleteButton mutationMode="pessimistic" />
    </Datagrid>
  </List>
);

export default BannerList;
