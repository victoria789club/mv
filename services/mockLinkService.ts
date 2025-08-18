// services/mockLinkService.ts
export class MockLinkService {
  getMovieLink(): string {
    return "https://mock.movie.com";
  }

  getCasinoLink(): string {
    return "https://mock.casino.com";
  }

  getDefaultLink(): string {
    return "https://mock.default.com";
  }

  getLink(type: string): string {
    switch (type) {
      case "movie":
        return this.getMovieLink();
      case "casino":
        return this.getCasinoLink();
      default:
        return this.getDefaultLink();
    }
  }
}
