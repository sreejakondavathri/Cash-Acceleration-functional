import type { Meta, StoryObj } from "@storybook/react-vite";
import TableHeader from "./TableHeader";

const meta: Meta<typeof TableHeader> = {
  title: "Molecules/TableHeader",
  component: TableHeader,
};

export default meta;

type Story = StoryObj<typeof TableHeader>;

export const ContractsHeader: Story = {
  args:{
    columns:[
      "Name",
      "Type",
      "Per Payment",
      "Term Length",
      "Payment Amount",
    ],
  },
};

export const CashKicksHeader: Story = {
  args:{
    columns:[
      "Name",
      "Status",
      "Maturity",
      "Total received",
      "Total financed",
    ],
  },
};