import type { Meta, StoryObj } from "@storybook/react-vite";
import Tabs from "./Tabs";

const meta: Meta<typeof Tabs> = {
  title: "Molecules/Tabs",
  component: Tabs,
};

export default meta;

type Story = StoryObj<typeof Tabs>;

export const ContractsActive: Story = {
  args: {
    activeTab: "contracts",
    onTabChange: () => {},
  },
};

export const CashKicksActive: Story = {
  args: {
    activeTab: "cashKicks",
    onTabChange: () => {},
  },
};