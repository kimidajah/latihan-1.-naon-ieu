import React from 'react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import GoogleIcon from '@mui/icons-material/Google';
import styles from './LoginForm.module.css';

const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
});

const LoginForm = () => {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Login</h2>
      <Formik
        initialValues={{ email: '', password: '' }}
        validationSchema={LoginSchema}
        onSubmit={(values, { setSubmitting }) => {
          // Handle login logic here
          alert(JSON.stringify(values, null, 2));
          setSubmitting(false);
        }}
      >
        {({ errors, touched, isSubmitting, handleChange, handleBlur, values }) => (
          <Form className={styles.form}>
            <TextField
              label="Email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.email && Boolean(errors.email)}
              helperText={touched.email && errors.email}
              fullWidth
              margin="normal"
            />
            <TextField
              label="Password"
              name="password"
              type="password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.password && Boolean(errors.password)}
              helperText={touched.password && errors.password}
              fullWidth
              margin="normal"
            />
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              className={styles.loginButton}
              disabled={isSubmitting}
            >
              Login
            </Button>
            <div className={styles.divider}>or</div>
            <Button
              variant="outlined"
              color="secondary"
              fullWidth
              startIcon={<GoogleIcon />}
              className={styles.googleButton}
              onClick={() => alert('Google Sign-In')}
            >
              Sign in with Google
            </Button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default LoginForm;
