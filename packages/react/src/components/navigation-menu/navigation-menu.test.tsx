import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "./navigation-menu";

describe("NavigationMenu", () => {
  it("renders navigation links and marks active item", () => {
    render(
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink href="/docs" active>
              Docs
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="/blog">Blog</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    );

    const docs = screen.getByRole("link", { name: "Docs" });
    const blog = screen.getByRole("link", { name: "Blog" });

    expect(docs).toHaveAttribute("aria-current", "page");
    expect(blog).not.toHaveAttribute("aria-current");
  });
});
