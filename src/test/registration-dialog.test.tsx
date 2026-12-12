import { saveRegistration } from "@/lib/saveRegistration";
import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { RegistrationDialog } from "@/components/legacy/RegistrationDialog";

vi.mock("@/lib/saveRegistration", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/saveRegistration")>()),
  startRegistration: async () => "token",
  saveRegistration: vi.fn(),
}));
const fill = (name: string, value: string) => {
  const field = document.getElementById("reg-" + name);
  if (!field) throw new Error("Missing field " + name);
  fireEvent.change(field, { target: { value } });
};

it("validates before saving and keeps answers on failure", async () => {
  vi.mocked(saveRegistration).mockRejectedValueOnce(new Error());
  const onOpenChange = vi.fn();
  render(<RegistrationDialog open activityName="Dance" onOpenChange={onOpenChange} />);
  const submit = screen.getByRole("button", { name: "Submit Registration" });
  fireEvent.click(submit);
  expect(screen.getAllByRole("alert").length).toBeGreaterThan(0);

  fill("participantName", "Test Student");
  fill("classSection", "12 B");
  fill("participation", "Group");
  expect(document.getElementById("reg-teamName")).toBeInTheDocument();
  fill("participation", "Solo");
  expect(document.getElementById("reg-teamName")).toBeNull();
  fill("contact", "@test");
  fireEvent.click(submit);
  expect(await screen.findByRole("alert")).toHaveTextContent(
    "We couldn’t confirm your registration.",
  );
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  expect(screen.getByRole("button", { name: "Keep Editing" })).toHaveFocus();
  expect(screen.queryByRole("button", { name: "Submit Registration" })).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Discard" }));
  expect(onOpenChange).toHaveBeenCalledWith(false);
});

it("confirms a successful submission", async () => {
  vi.mocked(saveRegistration).mockResolvedValueOnce("007");
  render(<RegistrationDialog open activityName="Dance" onOpenChange={vi.fn()} />);
  fill("participantName", "Demo");
  fill("classSection", "12 B");
  fill("participation", "Solo");
  fill("contact", "@demo");
  fireEvent.click(screen.getByRole("button", { name: "Submit Registration" }));
  expect(await screen.findByRole("status")).toHaveTextContent("Registration received");
  expect(screen.getByText("007")).toBeVisible();
});
