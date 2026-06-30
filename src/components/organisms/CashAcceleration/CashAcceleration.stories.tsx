import type { Meta, StoryObj } from "@storybook/react-vite";
import CashAcceleration from "./CashAcceleration";

const meta: Meta<typeof CashAcceleration> = {
  title: "Organisms/CashAcceleration",
  component: CashAcceleration,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

type Story = StoryObj<typeof CashAcceleration>;

export const Default: Story = {};