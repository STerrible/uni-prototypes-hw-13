import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AppContent } from './App';
import { ShopProvider } from './context/ShopContext';

function renderApp(route = '/') {
  return render(
    <MemoryRouter
      initialEntries={[route]}
      future={{ v7_relativeSplatPath: true, v7_startTransition: true }}
    >
      <ShopProvider>
        <AppContent />
      </ShopProvider>
    </MemoryRouter>
  );
}

beforeEach(() => {
  localStorage.clear();
});

test('отображает каталог товаров на главной странице', async () => {
  renderApp('/');

  expect(await screen.findByRole('heading', { name: /каталог/i })).toBeInTheDocument();
  expect(screen.getByText('Умная лампа Aura')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /избранное/i })).toBeInTheDocument();
});

test('открывает маршрут избранного и показывает пустое состояние', async () => {
  renderApp('/favourites');

  expect(await screen.findByRole('heading', { name: /избранное/i })).toBeInTheDocument();
  expect(screen.getByText(/список пока пуст/i)).toBeInTheDocument();
});

test('добавляет товар в избранное, сохраняет его и удаляет со страницы избранного', async () => {
  const user = userEvent.setup();
  renderApp('/');

  await screen.findByText('Умная лампа Aura');
  await user.click(
    screen.getByRole('button', { name: /добавить умная лампа aura в избранное/i })
  );
  await user.click(screen.getByRole('link', { name: /избранное/i }));

  expect(await screen.findByRole('heading', { name: /избранное/i })).toBeInTheDocument();
  expect(screen.getByText('Умная лампа Aura')).toBeInTheDocument();
  expect(screen.getByText(/количество: 1/i)).toBeInTheDocument();

  await waitFor(() => {
    expect(localStorage.getItem('fiber-shop:favourites')).toContain('smart-lamp-aura');
  });

  await user.click(screen.getByRole('button', { name: /удалить умная лампа aura/i }));
  expect(screen.getByText(/список пока пуст/i)).toBeInTheDocument();
});

test('восстанавливает избранное из localStorage', async () => {
  localStorage.setItem(
    'fiber-shop:favourites',
    JSON.stringify({
      'smart-lamp-aura': {
        quantity: 2,
        addedAt: '2026-06-27T09:00:00.000Z',
      },
    })
  );

  renderApp('/favourites');

  expect(await screen.findByText('Умная лампа Aura')).toBeInTheDocument();
  expect(screen.getByText(/количество: 2/i)).toBeInTheDocument();
});

test('добавляет товар в корзину и отображает итог', async () => {
  const user = userEvent.setup();
  renderApp('/');

  await screen.findByText('Умная лампа Aura');
  await user.click(screen.getByRole('button', { name: /добавить умная лампа aura в корзину/i }));
  await user.click(screen.getByRole('link', { name: /корзина/i }));

  expect(await screen.findByRole('heading', { name: /корзина/i })).toBeInTheDocument();
  expect(screen.getByText('Умная лампа Aura')).toBeInTheDocument();
  expect(screen.getByText(/итого/i)).toBeInTheDocument();
  expect(within(screen.getByLabelText('Итоги корзины')).getByText(/7\s490\s₽/)).toBeInTheDocument();
});
