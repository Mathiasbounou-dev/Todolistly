import type { ComponentType, ProgressIconsCenteredProps } from "@/components/application/progress-steps/progress-types";
import { IconLeft } from "./step-base";

const IconsWithText = <T extends ComponentType>(props: ProgressIconsCenteredProps<T>) => {
    const { type = "icon", size = "sm", connector = true, items } = props;
    const length = items.length;
    // single step component based on the type

    return (
        <div className="grid w-full grid-cols-1 items-start justify-start">
            {items.map((item, index) => {
                return (
                    <IconLeft key={index} {...(item as any)} size={size} connector={!connector ? false : item.connector || index !== length - 1} type={type} />
                );
            })}
        </div>
    );
};

export const Progress = {
    IconsWithText,
};

export default Progress;
