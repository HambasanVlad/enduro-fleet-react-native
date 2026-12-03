// Ecranul CREATE: formular gol, validare în același ecran.

import { useState } from 'react';
import { router } from 'expo-router';
import { useMotorcycles } from '../data/MotorcycleStore';
import { emptyForm, formToMotorcycle, isValid, validateForm } from '../model/motorcycleForm';
import FormScreen from '../components/FormScreen';
import MotorcycleFormFields from '../components/MotorcycleFormFields';

export default function AddMotorcycleScreen() {
  const { add } = useMotorcycles();
  const [form, setForm] = useState(emptyForm); // formular gol
  const [errors, setErrors] = useState({}); // nicio eroare la început

  function save() {
    const newErrors = validateForm(form);
    setErrors(newErrors);
    if (!isValid(newErrors)) return; // erorile apar în ecran, nu salvăm
    add(formToMotorcycle(form, 0)); // id-ul real îl dă store-ul
    router.back(); // înapoi la listă
  }

  return (
    <FormScreen buttonText="Add" onSave={save}>
      <MotorcycleFormFields form={form} errors={errors} onChange={setForm} />
    </FormScreen>
  );
}
