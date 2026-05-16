<template>
  <div class="container">
    <h1>Registration</h1>
    <Form @submit="submitForm" :validation-schema="schema">
      <div class="field">
        <label>Email</label>
        <Field
            name="email"
            type="email"
            v-slot="{ field, meta }"
        >
          <input
              v-bind="field"
              placeholder="Email"
              :class="getClass(meta)"
          />
        </Field>
        <ErrorMessage name="email" class="error" />
      </div>
      <div class="field">
        <label>Password</label>
        <Field
            name="password"
            v-slot="{ field, meta }"
        >
          <input
              v-bind="field"
              type="password"
              placeholder="Password"
              :class="getClass(meta)"
          />
        </Field>
        <ErrorMessage name="password" class="error" />
        <ul class="rules">
          <li :class="passwordChecks.length ? 'good' : 'bad'">
            Length >= 8
          </li>
          <li :class="passwordChecks.number ? 'good' : 'bad'">
            Numbers
          </li>
          <li :class="passwordChecks.lower ? 'good' : 'bad'">
            Lowercase letters
          </li>
          <li :class="passwordChecks.upper ? 'good' : 'bad'">
            Uppercase letters
          </li>
          <li :class="passwordChecks.special ? 'good' : 'bad'">
            Special symbols
          </li>
        </ul>
      </div>
      <div class="checkbox">
        <Field
            name="agree"
            type="checkbox"
        />
        <label>I agree with license agreement</label>
      </div>
      <ErrorMessage name="agree" class="error" />
      <button :disabled="!isValid">
        Register
      </button>
    </Form>
  </div>
</template>
<script setup>
import { computed, ref } from 'vue'
import { Form, Field, ErrorMessage } from 'vee-validate'
import * as yup from 'yup'
const passwordValue = ref('')
const schema = yup.object({
  email: yup
      .string()
      .email('Invalid email')
      .required('Required'),
  password: yup
      .string()
      .required('Required')
      .min(8, 'Minimum 8 symbols')
      .matches(/[0-9]/, 'Need number')
      .matches(/[a-z]/, 'Need lowercase')
      .matches(/[A-Z]/, 'Need uppercase')
      .matches(/[^A-Za-z0-9]/, 'Need special symbol'),
  agree: yup
      .boolean()
      .oneOf([true], 'Required')
})
const passwordChecks = computed(() => ({
  length: passwordValue.value.length >= 8,
  number: /[0-9]/.test(passwordValue.value),
  lower: /[a-z]/.test(passwordValue.value),
  upper: /[A-Z]/.test(passwordValue.value),
  special: /[^A-Za-z0-9]/.test(passwordValue.value)
}))
const isValid = computed(() => {
  const p = passwordChecks.value
  return (
      p.length &&
      p.number &&
      p.lower &&
      p.upper &&
      p.special
  )
})
const getClass = (meta) => {
  if (!meta.touched) return ''

  return meta.valid ? 'valid' : 'invalid'
}
const submitForm = (values) => {
  alert('Success!')
}
window.addEventListener('input', (e) => {
  if (e.target.type === 'password') {
    passwordValue.value = e.target.value
  }
})
</script>
<style scoped>
.container {
  max-width: 400px;
  margin: 30px auto;
  font-family: Arial;
}
.field {
  margin-bottom: 20px;
}
input {
  width: 100%;
  padding: 8px;
}
.valid {
  border: 2px solid green;
}
.invalid {
  border: 2px solid red;
}
.error {
  color: red;
  font-size: 14px;
}
.rules {
  margin-top: 10px;
  padding-left: 20px;
}
.good {
  color: green;
}
.bad {
  color: red;
}
.checkbox {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}
button {
  padding: 10px 20px;
}
button:disabled {
  opacity: 0.5;
}
</style>