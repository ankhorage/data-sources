import type { FlowApiOperationDescriptor } from './types.js';

/*** Returns the owner entry only when the presented descriptor is exactly the registered one. */
export function findFlowOwnerEntry<
  Entry extends { readonly descriptor: FlowApiOperationDescriptor },
>(entries: ReadonlyMap<string, Entry>, descriptor: FlowApiOperationDescriptor): Entry | undefined {
  const entry = entries.get(descriptor.source.handle);
  return entry !== undefined &&
    descriptor.id === descriptor.source.handle &&
    JSON.stringify(descriptor) === JSON.stringify(entry.descriptor)
    ? entry
    : undefined;
}
