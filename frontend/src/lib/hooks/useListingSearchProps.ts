import { useEffect, useLayoutEffect } from "react";
import { useStore } from "../store";
import { FormDataNormalizer } from "@/components/app-ui/common/nav/top-nav-area/filters-dialog/form-data-normalizer";

export default function useListingSearchProps(props?: { deps?: Array<any> }) {
  const { deps } = props ?? {};
  const { defaultSearchValues, setDefaultSearchValues } = useStore();

  const setter = () => {
    const searchString = {} as Record<string, any>;

    window.location.search
      .replace("?", "")
      .replaceAll("filters.", "")
      .split("&")
      .forEach((item) => {
        const [key, value] = item.split("=");
        const isNumber = !isNaN(Number(value));

        if (Object.hasOwn(searchString, key))
          searchString[key] = [
            searchString[key],
            isNumber ? Number(value) : value,
          ].flat();
        else searchString[key] = isNumber ? Number(value) : value;
      });

    setDefaultSearchValues(FormDataNormalizer(searchString));
  };

  useEffect(setter, [...(deps?.length ? deps : [])]);

  return {
    defaultSearchValues: defaultSearchValues,
    setDefaultSearchValues: setDefaultSearchValues,
  };
}
