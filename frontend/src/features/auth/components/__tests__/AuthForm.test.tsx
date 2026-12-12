import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "@/test/renderWithProviders";
import { AuthForm } from "@/features/auth/components/AuthForm";
import * as authApi from "@/features/auth/queries/authApi";

jest.mock("@/features/auth/queries/authApi");

const loginMock = authApi.loginUser as jest.Mock;
const registerMock = authApi.registerUser as jest.Mock;

describe("AuthForm", () => {
  beforeEach(() => {
    loginMock.mockReset();
    registerMock.mockReset();
  });

  it("shows a validation error for a short password", async () => {
    renderWithProviders(<AuthForm />);
    await userEvent.type(screen.getByPlaceholderText("Email"), "a@b.com");
    await userEvent.type(screen.getByPlaceholderText("Password"), "short");
    const buttons = screen.getAllByRole("button", { name: /sign in/i });
    await userEvent.click(buttons[buttons.length - 1]);

    expect(screen.getByText(/at least 8 characters/i)).toBeInTheDocument();
    expect(loginMock).not.toHaveBeenCalled();
  });

  it("calls the login api with valid credentials", async () => {
    loginMock.mockResolvedValue({ id: "u1", name: "Kuldeep", email: "a@b.com" });
    renderWithProviders(<AuthForm />);
    await userEvent.type(screen.getByPlaceholderText("Email"), "a@b.com");
    await userEvent.type(screen.getByPlaceholderText("Password"), "longenough");
    const buttons = screen.getAllByRole("button", { name: /sign in/i });
    await userEvent.click(buttons[buttons.length - 1]);

    await waitFor(() => expect(loginMock).toHaveBeenCalled());
    expect(loginMock.mock.calls[0][0]).toEqual({ email: "a@b.com", password: "longenough" });
  });

  it("registers with a name once the sign up tab is active", async () => {
    registerMock.mockResolvedValue({ id: "u2", name: "Kuldeep", email: "a@b.com" });
    renderWithProviders(<AuthForm />);
    await userEvent.click(screen.getByRole("button", { name: /sign up/i }));
    await userEvent.type(screen.getByPlaceholderText("Name"), "Kuldeep");
    await userEvent.type(screen.getByPlaceholderText("Email"), "a@b.com");
    await userEvent.type(screen.getByPlaceholderText("Password"), "longenough");
    await userEvent.click(screen.getByRole("button", { name: /create account/i }));

    await waitFor(() => expect(registerMock).toHaveBeenCalled());
    expect(registerMock.mock.calls[0][0]).toEqual({
      name: "Kuldeep",
      email: "a@b.com",
      password: "longenough",
    });
  });

  it("toggles password visibility", async () => {
    renderWithProviders(<AuthForm />);
    const password = screen.getByPlaceholderText("Password");
    expect(password).toHaveAttribute("type", "password");
    await userEvent.click(screen.getByRole("button", { name: /show password/i }));
    expect(password).toHaveAttribute("type", "text");
  });
});
