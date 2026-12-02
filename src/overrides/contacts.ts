import { EpostixConfigurationError } from '../core/errors.ts';
import type { EpostixTransport, RequestOptions } from '../core/transport.ts';
import { operations } from '../generated/operations.ts';
import type { RawContent } from './inbound.ts';

export async function downloadContactExport(
  transport: EpostixTransport,
  exportId: string,
  options?: RequestOptions,
): Promise<RawContent> {
  const raw = await transport.executeRaw(operations.downloadContactExport, { path: [exportId] }, options);

  if (!raw.body) {
    throw new EpostixConfigurationError('the server returned no body for the export file');
  }

  return {
    body: raw.body,
    contentType: raw.headers.get('content-type') ?? 'application/octet-stream',
    responseMetadata: raw.responseMetadata,
  };
}
