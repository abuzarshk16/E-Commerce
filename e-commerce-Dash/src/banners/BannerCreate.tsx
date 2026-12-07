import {
  Create,
  ImageField,
  ImageInput,
  NumberInput,
  SimpleForm,
  TextInput,
  BooleanInput,
  required,
} from "react-admin";

const BannerCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="name" validate={required()} fullWidth />
      <TextInput source="altText" fullWidth />
      <NumberInput source="sortOrder" defaultValue={0} min={0} />
      <BooleanInput source="isActive" defaultValue />
      <ImageInput
        source="image"
        validate={required()}
        accept={{ "image/*": [".png", ".jpg", ".jpeg", ".webp"] }}
      >
        <ImageField source="src" />
      </ImageInput>
    </SimpleForm>
  </Create>
);

export default BannerCreate;
