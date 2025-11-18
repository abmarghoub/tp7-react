import { render, screen, fireEvent } from '@testing-library/react';
import Form from './Form';

test('affiche une erreur si le champ est vide', () => {
  render(<Form />);
  const button = screen.getByText('Envoyer');
  fireEvent.click(button);
  expect(screen.getByText('Le champ est obligatoire')).toBeInTheDocument();
});
