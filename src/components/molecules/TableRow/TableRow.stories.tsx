import type { Meta, StoryObj } from "@storybook/react-vite";
import TableRow from "./TableRow";

const meta: Meta<typeof TableRow> = {
  title: "Molecules/TableRow",
  component: TableRow,
};

export default meta;

type Story = StoryObj<typeof TableRow>;

export const ContractRow: Story = {
  args:{
    values:[
      "Contract 1",
      "Monthly",
      "$12,000",
      "12 Months",
      "$126,722",
    ],
  },
};

export const CashKickRow: Story = {
  args:{
    values:[
      "My First Advance",
      "Pending",
      "Apr 03, 2022",
      "$150,000",
      "$170,454",
    ],
    showBadge: true,
  },
};