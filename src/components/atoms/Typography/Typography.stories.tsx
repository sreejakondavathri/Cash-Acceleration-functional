import type {Meta,StoryObj} from "@storybook/react-vite";
import Typography from "./Typography";

const meta: Meta<typeof Typography> = {
    title: "Atoms/Typography",
    component: Typography,
};

export default meta;

type Story=StoryObj<typeof Typography>

export const Title:Story={
    args:{
        children: "Cash Acceleration",
        variant: "title"
    }
};

export const Header:Story={
    args:{
        children: "Payment Amount",
        variant: "header"
    }
};

export const Body:Story={
    args:{
        children: "Contract 1",
        variant: "body"
    }
};

export const Caption:Story={
    args:{
        children: "12% fee",
        variant: "caption"
    }
};