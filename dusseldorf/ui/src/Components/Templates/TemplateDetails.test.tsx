/**
 * @jest-environment jsdom
 */

// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";

// Regression test for AB#2636: the template payload textarea had no
// programmatic label, so screen readers did not announce the visible template
// title (e.g. "XSS alert() domain") on focus.

jest.mock("./CreateAsRuleDialog", () => ({ CreateAsRuleDialog: () => null }));

import { TemplateDetails } from "./TemplateDetails";
import { Template } from "../../Types/Template";

const template: Template = {
    id: "jsalertdom",
    title: "XSS alert() domain",
    description: "Returns a page that pops an alert with the domain.",
    rules: [{ name: "alert", networkprotocol: "http" }]
};

test("template payload textarea is labelled by the template title", () => {
    render(<TemplateDetails template={template} />);

    expect(screen.getByRole("textbox", { name: "XSS alert() domain" })).toBeInTheDocument();
});
