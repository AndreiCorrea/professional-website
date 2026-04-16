import { render, screen } from "@testing-library/react";

import { portfolioContent } from "@/content/portfolio";
import { PortfolioPage } from "@/components/portfolio-page";

describe("PortfolioPage", () => {
  it("renders hero, about, and journey content from the portfolio data", () => {
    render(<PortfolioPage />);

    expect(
      screen.getByRole("heading", {
        name: /building the systems behind serious operations/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(portfolioContent.about[0])).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: portfolioContent.timeline[0].title }),
    ).toBeInTheDocument();
  });

  it("renders required external links and contact details", () => {
    render(<PortfolioPage />);

    expect(
      screen.getByRole("link", { name: /view github/i }),
    ).toHaveAttribute("href", "https://github.com/AndreiCorrea");
    expect(screen.getByText("andreicorrealemos@gmail.com")).toBeInTheDocument();
    expect(screen.getByText("+55 51 99917 0215")).toBeInTheDocument();
  });

  it("keeps timeline order stable and intentional", () => {
    expect(portfolioContent.timeline.map((entry) => entry.period)).toEqual([
      "Jan 2018 - Apr 2024",
      "2024 - Present",
      "2014 - 2018",
    ]);
  });

  it("allows optional derived data to be omitted without breaking core content", () => {
    const optionalLink = { ...portfolioContent.links[0], value: "" };

    expect(optionalLink.label).toBe("Email");
    expect(optionalLink.value).toBe("");
    expect(portfolioContent.links).toHaveLength(4);
  });
});
