import { FormData } from "@/components/app-ui/common/nav/top-nav-area/filters-dialog/form-data-normalizer";

export default function SearchUrlFromFiltersForm({
  data,
  pathname,
}: {
  data: FormData;
  pathname?: string;
}) {
  const keys = Object.keys(data);
  const searchParams = new URLSearchParams();

  keys.forEach((key) => {
    const value = data[key as keyof FormData];
    if (typeof value !== "object") {
      if (Boolean(value) && value !== null) {
        searchParams.append(`filters.${key}`, value.toString());
      }
    } else if (Array.isArray(value)) {
      value
        .sort()
        .forEach((element) =>
          searchParams.append(`filters.${key}`, element.toString()),
        );
    } else return;
  });

  if (
    window.location.pathname === "/search/map" ||
    window.location.pathname === "/search/list"
  )
    return `${window.location.pathname}?${searchParams.toString()}`;
  else
    return `${pathname ? pathname : "/search/list"}?${searchParams.toString()}`;
}
