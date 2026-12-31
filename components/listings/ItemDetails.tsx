import type { ReactElement } from "react";

type ItemDetailsProps = {
  title: string;
};

export const ItemDetails = ({ title }: ItemDetailsProps): ReactElement => {
  return (
    <h1 className="mx-auto w-full max-w-300 px-6 py-8 md:px-8">
      Item page for item {title}
    </h1>
  );
};
