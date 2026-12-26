import { T } from "@/components/ui/t";

export function PhotoCount({ count }: { count: number }) {
  return <T th={`${count} รูป`} en={count === 1 ? "1 photo" : `${count} photos`} />;
}
