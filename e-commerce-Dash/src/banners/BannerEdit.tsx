import {
  BooleanInput,
  Edit,
  ImageField,
  ImageInput,
  NumberInput,
  SimpleForm,
  TextInput,
  required,
} from "react-admin";

const BannerEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="name" validate={required()} fullWidth />
      <TextInput source="altText" fullWidth />
      <NumberInput source="sortOrder" min={0} />
      <BooleanInput source="isActive" />
      <ImageInput
        source="image"
        accept={{ "image/*": [".png", ".jpg", ".jpeg", ".webp"] }}
      >
        <ImageField source="src" />
      </ImageInput>
    </SimpleForm>
  </Edit>
);

export default BannerEdit;
