import type {Meta,StoryObj} from "@storybook/react-vite";
import TabButton from "./TabButton";

const meta: Meta<typeof TabButton> = {
    title: "Atoms/TabButton",
    component: TabButton,
};

export default meta;

type Story=StoryObj<typeof TabButton>

export const Active:Story={
    args:{
        label: "My Contracts",
        active: true
    }
};

export const Inactive:Story={
    args:{
        label: "My Cash Kicks",
        active: false
    }
};