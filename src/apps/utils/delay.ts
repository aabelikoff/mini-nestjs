export default function delay<T>( value: T, ms: number): Promise<T> {
  return new Promise((r) => setTimeout(() => r(value), ms));
}
