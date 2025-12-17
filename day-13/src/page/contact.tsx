import {
  Button,
  Checkbox,
  DatePicker,
  Form,
  Input,
  Masonry,
  message,
  Select,
  Spin,
  Typography,
  Upload,
  type DatePickerProps,
  type FormProps,
} from "antd";
import { Icon } from "../assets/icon";
import type { TabsProps, UploadFile } from "antd/lib";
import { Tabs } from "antd";

import { InboxOutlined } from "@ant-design/icons";
import type { UploadChangeParam } from "antd/es/upload";

const imageList = [
  "https://images.unsplash.com/photo-1510001618818-4b4e3d86bf0f",
  "https://images.unsplash.com/photo-1507513319174-e556268bb244",
  "https://images.unsplash.com/photo-1474181487882-5abf3f0ba6c2",
  "https://images.unsplash.com/photo-1492778297155-7be4c83960c7",
  "https://images.unsplash.com/photo-1508062878650-88b52897f298",
  "https://images.unsplash.com/photo-1506158278516-d720e72406fc",
  "https://images.unsplash.com/photo-1552203274-e3c7bd771d26",
  "https://images.unsplash.com/photo-1528163186890-de9b86b54b51",
  "https://images.unsplash.com/photo-1727423304224-6d2fd99b864c",
  "https://images.unsplash.com/photo-1675090391405-432434e23595",
  "https://images.unsplash.com/photo-1554196967-97a8602084d9",
  "https://images.unsplash.com/photo-1491961865842-98f7befd1a60",
  "https://images.unsplash.com/photo-1721728613411-d56d2ddda959",
  "https://images.unsplash.com/photo-1731901245099-20ac7f85dbaa",
  "https://images.unsplash.com/photo-1617694455303-59af55af7e58",
  "https://images.unsplash.com/photo-1709198165282-1dab551df890",
];

const items: TabsProps["items"] = [
  {
    key: "1",
    label: "Mirohun",
    children: "Content of Tab Pane 1",
  },
  {
    key: "2",
    label: "Azizbek",
    children: (
      <div>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas
        corporis voluptatem nisi, nesciunt fugiat eos alias quibusdam totam
        voluptatum eveniet. Non a excepturi officia aut, expedita et labore
        incidunt accusantium.
      </div>
    ),
  },
  {
    key: "3",
    label: "Suxrob",
    children: (
      <div>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum omnis
        labore debitis temporibus ipsam iure quae accusantium, dignissimos
        dolorem laboriosam quaerat! Consectetur amet obcaecati dolores veritatis
        nihil quis saepe ex!
      </div>
    ),
  },
];

type FieldType = {
  username?: string;
  password?: string;
  remember?: string;
  location?: string;
};

const Contact = () => {
  const [messageApi, contextHolder] = message.useMessage();

  const onChange = (key: string) => {
    console.log(key);
  };

  const onChange2: DatePickerProps["onChange"] = (date, dateString) => {
    console.log(date, dateString);
  };

  const onFinish: FormProps<FieldType>["onFinish"] = (values) => {
    console.log("Success:", values);
  };

  const onchangeImage = (data: UploadChangeParam<UploadFile<any>>) => {
    console.log(data);
    // setFileList
  };

  return (
    <div className="container">
      {contextHolder}
      <Spin />
      <Button type="primary" onClick={() => messageApi.success("lorem")}>
        send
      </Button>
      <iframe
        width="560"
        height="315"
        src="https://www.youtube.com/embed/48yuxHMSrM8?si=g1ReKrhLtNhw1YAK"
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      ></iframe>
      <Upload.Dragger
        fileList={[]}
        onChange={onchangeImage}
        beforeUpload={() => false}
        multiple
        name="image"
      >
        <p className="ant-upload-drag-icon">
          <InboxOutlined />
        </p>
        <p className="ant-upload-text">
          Click or drag file to this area to upload
        </p>
        <p className="ant-upload-hint">
          Support for a single or bulk upload. Strictly prohibited from
          uploading company data or other banned files.
        </p>
      </Upload.Dragger>

      <div className="mb-[30px] mt-[30px]">
        <Form
          name="basic"
          layout="vertical"
          className="max-w-[600px]"
          initialValues={{ remember: true, username: "Mirohun007" }}
          onFinish={onFinish}
        >
          <Form.Item<FieldType>
            label="Username"
            name="username"
            rules={[{ required: true, message: "Please input your username!" }]}
          >
            <Input size="large" />
          </Form.Item>

          <Form.Item<FieldType>
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please input your password!" }]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item<FieldType>
            name="location"
            label="Location"
            rules={[{ required: true, message: "Please input your password!" }]}
          >
            <Select
              options={[
                { value: "jack", label: "Jack" },
                { value: "lucy", label: "Lucy" },
                { value: "Yiminghe", label: "yiminghe" },
                { value: "disabled", label: "Disabled", disabled: true },
              ]}
            />
          </Form.Item>

          <Form.Item<FieldType>
            name="remember"
            valuePropName="checked"
            label={null}
          >
            <Checkbox>Remember me</Checkbox>
          </Form.Item>

          <Button type="primary" htmlType="submit">
            Submit
          </Button>
        </Form>
      </div>

      {/* form */}
      <DatePicker onChange={onChange2} />
      <Tabs defaultActiveKey="1" items={items} onChange={onChange} />
      <Button icon={<Icon />} iconPlacement="end" type="primary">
        lorem
      </Button>
      <Button type="default">lorem</Button>
      <Button type="dashed">lorem</Button>
      <Typography.Title level={2}>lorem</Typography.Title>
      <Typography.Paragraph>lorem</Typography.Paragraph>
      <Masonry
        columns={4}
        gutter={30}
        items={imageList.map((img, index) => ({
          key: `item-${index}`,
          data: img,
        }))}
        itemRender={({ data }) => (
          <img
            src={`${data}?w=523&auto=format`}
            alt="sample"
            style={{ width: "100%" }}
          />
        )}
      />
    </div>
  );
};

export default Contact;
