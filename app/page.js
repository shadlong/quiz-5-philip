'use client';

import { Form, Input, DatePicker, Radio, Select, Button } from 'antd';
import dayjs from 'dayjs';

const { Option } = Select;

export default function Home() {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    console.log('Form Data:', values);
  };

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-2xl font-bold mb-8">Student Registration Form</h1>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        className="max-w-md"
      >
        <Form.Item
          label="Full Name"
          name="fullName"
          rules={[{ required: true, message: 'Please enter your full name' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: 'Please enter your email' },
            { type: 'email', message: 'Please enter a valid email' }
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Date of Birth"
          name="dateOfBirth"
          rules={[{ required: true, message: 'Please select your date of birth' }]}
        >
          <DatePicker />
        </Form.Item>

        <Form.Item
          label="Gender"
          name="gender"
          rules={[{ required: true, message: 'Please select your gender' }]}
        >
          <Radio.Group>
            <Radio value="Male">Male</Radio>
            <Radio value="Female">Female</Radio>
          </Radio.Group>
        </Form.Item>

        <Form.Item
          label="Grade"
          name="grade"
          rules={[{ required: true, message: 'Please select your grade' }]}
        >
          <Select placeholder="Select grade">
            <Option value="X">X</Option>
            <Option value="XI">XI</Option>
            <Option value="XII">XII</Option>
          </Select>
        </Form.Item>

        <Form.Item
          label="Extracurricular Activity"
          name="activity"
          rules={[{ required: true, message: 'Please select an activity' }]}
        >
          <Select placeholder="Select activity">
            <Option value="Basketball">Basketball</Option>
            <Option value="Futsal">Futsal</Option>
            <Option value="Music">Music</Option>
            <Option value="Flag Raising Team">Flag Raising Team</Option>
          </Select>
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Register
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}
