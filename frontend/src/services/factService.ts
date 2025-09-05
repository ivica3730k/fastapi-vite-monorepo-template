import axios from "axios";
import type { paths, components } from "../api/api";

// Axios instance
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
});

// Custom errors
export class FactServiceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "FactServiceError";
  }
}

export class FactNotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "FactNotFoundError";
  }
}

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}

export const factService = {
  async getFact(id: number): Promise<components["schemas"]["FactDTO"]> {
    try {
      const res = await apiClient.get<
        paths["/facts/{id}"]["get"]["responses"]["200"]["content"]["application/json"]
      >(`/facts/${id}`);

      return res.data;
    } catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response) {
        const { status, data } = err.response;

        if (status === 404) {
          const dto = data as components["schemas"]["NotFoundDTO"];
          throw new FactNotFoundError(dto.message);
        }

        if (status === 422) {
          const dto = data as components["schemas"]["HTTPValidationError"];
          const msg =
            dto.detail?.map((d) => d.msg).join(", ") ?? "Validation failed";
          throw new ValidationError(msg);
        }
      }

      throw new FactServiceError(
        err instanceof Error ? err.message : "Failed to fetch fact",
      );
    }
  },
};
