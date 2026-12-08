import { ContactPage } from '../src/pages/ContactPage';
import { validateContactForm } from '../src/components/InputValidation';
import { render } from '@testing-library/react';

describe('ContactPage', () => {
  test('renders contact form fields', () => {
    const { getByLabelText } = render(<ContactPage />);
    expect(getByLabelText('Name:')).toBeInTheDocument();
    expect(getByLabelText('Email:')).toBeInTheDocument();
    expect(getByLabelText('Message:')).toBeInTheDocument();
  });

  test('validates contact form', () => {
    expect(validateContactForm({ name: '', email: 'test@domain.com', message: 'Hello' })).toBe(false);
    expect(validateContactForm({ name: 'John', email: 'invalid-email', message: 'Hello' })).toBe(false);
    expect(validateContactForm({ name: 'John', email: 'john@domain.com', message: 'Hello' })).toBe(true);
  });
});
