import { describe, expect, it } from "vitest";
import { HIDE_SEED_BOOKS, SEED_BOOK_URL } from "@/lib/constants/bookshelf";
import * as bookshelfApi from "./api";
import * as seedFilterImplementation from "./lib/seedFilter";

describe("Bookshelf helper API", () => {
  it("re-exports the existing seed-filter implementation unchanged", () => {
    expect(bookshelfApi.excludeSeedBooks).toBe(seedFilterImplementation.excludeSeedBooks);
    expect(bookshelfApi.filterSeedBooks).toBe(seedFilterImplementation.filterSeedBooks);
  });

  it("keeps seed-book filtering behavior unchanged", () => {
    const seedBook = { id: "seed", book_url: SEED_BOOK_URL };
    const uploadedBook = { id: "uploaded", book_url: "https://storage.example/book.pdf" };
    const urlMissingBook = { id: "url-missing", book_url: null };

    expect(bookshelfApi.filterSeedBooks([seedBook, uploadedBook, urlMissingBook])).toEqual(
      HIDE_SEED_BOOKS ? [uploadedBook, urlMissingBook] : [seedBook, uploadedBook, urlMissingBook],
    );
  });
});