import Greeting from "./Greeting";
import { render, screen } from "@testing-library/react";
import userEvent from '@testing-library/user-event';

describe('Greeting component', () => {
  test("render Greeting to you as a text", () => {
    render(<Greeting />);
    const getTextMth = screen.getByText("Greeting to you", { exact: false });
    expect(getTextMth).toBeInTheDocument();
  });

  test('render Nice to see you as a text id the button not clicked', () => {
    render(<Greeting/>);
    const notChangedText = screen.getByText('Nice to see', {exact: false})
    expect(notChangedText).toBeInTheDocument();
  })

  test('render "Changed!" if the button was clicked', () => {
    render(<Greeting/>);
    const buttonElement = screen.getByRole('button');
    userEvent.click(buttonElement);

    const outputElement = screen.getByText('Changed!', {exact: false});
    expect(outputElement).toBeInTheDocument;
  })

  test('does not render "Nice to see you" if the button was clicked', () => {
    render(<Greeting/>);

     const buttonElement = screen.getByRole('button');
    userEvent.click(buttonElement);
    
    const outputElement = screen.queryByText('Nice to see', { exact: false});
    expect(outputElement).toBeNull();
  })
});
