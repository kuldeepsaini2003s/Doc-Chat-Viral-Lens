import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Citations } from "@/features/chat/components/Citations";

const citations = [{ documentName: "resume.pdf", version: 2, page: 3 }];

describe("Citations", () => {
  it("renders nothing when there are no citations", () => {
    const { container } = render(<Citations citations={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("reveals the sources when the toggle is clicked", async () => {
    render(<Citations citations={citations} />);
    expect(screen.queryByText(/resume.pdf/)).not.toBeInTheDocument();

    await userEvent.click(screen.getByText(/show 1 source/i));
    expect(screen.getByText("resume.pdf")).toBeInTheDocument();
    expect(screen.getByText(/v2 · page 3/)).toBeInTheDocument();
  });
});
