import './App.css'
import { ContactForm } from './components';
import { brand } from '@adaptavant/eds-brands/setmore-black';
import { Root } from '@adaptavant/eds-core';
import { translations } from '@adaptavant/eds-translations/english';

function App() {
  return (
    <div className="flex flex-col items-center justify-center p-4">
      <h2 className="text-center text-gray-400 mb-6">Sample SB form with React + Tanstack form + Tailwind</h2>
      <main className="w-[60%]">
        <Root colorScheme="light" brand={brand} translations={translations}>
          <ContactForm />
        </Root>
      </main>
    </div>
  )
}

export default App