import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { useForm, Controller, SubmitHandler } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import LinearGradient from 'react-native-linear-gradient';
import { LoginForm } from '../types/types';
import { authStyles } from '../styles/style';
import { userData } from '../Data/data';
import { RootStackParamList } from '../../types/types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'SignUp'
>;
const schema = yup.object().shape({
  email: yup
    .string()
    .required('Email is required')
    .email('Enter a valid email address'),

  password: yup
    .string()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters'),
});
const Login = () => {
  const [incorrectCredentials, setIncorrectCredentials] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: yupResolver(schema),
    defaultValues: {
      email: '',
      password: '',
    },
  });
  const navigate = useNavigation<NavigationProp>();
  const verifyLogin = (data: LoginForm) => {
    console.log('Users:', userData);
    const login_user = userData.find(
      user => user.email === data.email && user.password === data.password,
    );
    if (login_user) {
      console.log('Login successful:', login_user);
      navigate.navigate('Home', {user: login_user});
    } else {
      setIncorrectCredentials(true);
    }
  };
  const onSubmit: SubmitHandler<LoginForm> = data => {
    console.log(data);
    verifyLogin(data);
  };
  return (
    <LinearGradient
      colors={['#667eea', '#764ba2', '#6B73FF']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={authStyles.container}
    >
      <View style={authStyles.card}>
        <Text style={authStyles.title}>Login</Text>

        {/* First Name */}
        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <View style={authStyles.inputWrapper}>
              <Text style={authStyles.label}>Email</Text>
              <TextInput
                placeholder="Enter your email"
                placeholderTextColor="#999"
                style={[
                  authStyles.input,
                  errors.email && authStyles.inputError,
                ]}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
              />
              {errors.email && (
                <Text style={authStyles.errorText}>{errors.email.message}</Text>
              )}
            </View>
          )}
        />

        {/* Last Name */}
        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <View style={authStyles.inputWrapper}>
              <Text style={authStyles.label}>Password</Text>
              <TextInput
                placeholder="Enter your password"
                placeholderTextColor="#999"
                style={[
                  authStyles.input,
                  errors.password && authStyles.inputError,
                ]}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                secureTextEntry={true}
              />
              {errors.password && (
                <Text style={authStyles.errorText}>
                  {errors.password.message}
                </Text>
              )}
            </View>
          )}
        />
        {incorrectCredentials && (
          <Text style={authStyles.errorCredentials}>
            Incorrect email or password
          </Text>
        )}
        {/* Submit Button */}
        <TouchableOpacity
          style={authStyles.button}
          onPress={handleSubmit(onSubmit)}
        >
          <Text style={authStyles.buttonText}>Submit</Text>
        </TouchableOpacity>
        <View style={authStyles.dontHaveAccountContainer}>
          <Text style={authStyles.dontHaveAccountText}>
            Dont have an account?
          </Text>
          <TouchableOpacity onPress={() => navigate.navigate('SignUp')}>
            <Text style={authStyles.SignUpText}> Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </LinearGradient>
  );
};

export default Login;
