import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { useForm, Controller, SubmitHandler } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import LinearGradient from 'react-native-linear-gradient';
import { authStyles } from '../styles/style';
import { SignUpForm } from '../types/types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { userData } from '../Data/data';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../types/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'SignUp'>;

const schema = yup.object().shape({
  firstName: yup
    .string()
    .required('First name is required')
    .min(2, 'First name must be at least 2 characters'),

  lastName: yup
    .string()
    .required('Last name is required')
    .min(2, 'Last name must be at least 2 characters'),

  email: yup
    .string()
    .required('Email is required')
    .email('Enter a valid email address'),

  password: yup
    .string()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters'),
});
const SignUp = () => {
  const navigate = useNavigation<NavigationProp>();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpForm>({
    resolver: yupResolver(schema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
    },
  });
  const [behaviour, setBehaviour] = useState<'padding' | undefined>('padding');

  useEffect(() => {
    const showListener = Keyboard.addListener('keyboardDidShow', () => {
      setBehaviour('padding');
    });
    const hideListener = Keyboard.addListener('keyboardDidHide', () => {
      setBehaviour(undefined);
    });

    return () => {
      showListener.remove();
      hideListener.remove();
    };
  }, []);

  const onSubmit: SubmitHandler<SignUpForm> = data => {
    console.log(data);
    userData.push(data);
    navigate.navigate('Home', { user: data });
  };
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'position' : behaviour}
      style={{ flex: 1 }}
    >
      <LinearGradient
        colors={['#667eea', '#764ba2', '#6B73FF']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={authStyles.container}
      >
        <View style={authStyles.card}>
          <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Text style={authStyles.title}>Sign Up</Text>

            {/* First Name */}
            <Controller
              control={control}
              name="firstName"
              render={({ field: { onChange, onBlur, value } }) => (
                <View style={authStyles.inputWrapper}>
                  <Text style={authStyles.label}>First Name</Text>
                  <TextInput
                    placeholder="Enter your first name"
                    placeholderTextColor="#999"
                    style={[
                      authStyles.input,
                      errors.firstName && authStyles.inputError,
                    ]}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                  />
                  {errors.firstName && (
                    <Text style={authStyles.errorText}>
                      {errors.firstName.message}
                    </Text>
                  )}
                </View>
              )}
            />

            {/* Last Name */}
            <Controller
              control={control}
              name="lastName"
              render={({ field: { onChange, onBlur, value } }) => (
                <View style={authStyles.inputWrapper}>
                  <Text style={authStyles.label}>Last Name</Text>
                  <TextInput
                    placeholder="Enter your last name"
                    placeholderTextColor="#999"
                    style={[
                      authStyles.input,
                      errors.lastName && authStyles.inputError,
                    ]}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                  />
                  {errors.lastName && (
                    <Text style={authStyles.errorText}>
                      {errors.lastName.message}
                    </Text>
                  )}
                </View>
              )}
            />

            {/* Email */}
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
                    <Text style={authStyles.errorText}>
                      {errors.email.message}
                    </Text>
                  )}
                </View>
              )}
            />

            {/* Password */}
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
                    secureTextEntry
                  />
                  {errors.password && (
                    <Text style={authStyles.errorText}>
                      {errors.password.message}
                    </Text>
                  )}
                </View>
              )}
            />

            {/* Submit Button */}
            <TouchableOpacity
              style={authStyles.button}
              onPress={handleSubmit(onSubmit)}
            >
              <Text style={authStyles.buttonText}>Submit</Text>
            </TouchableOpacity>
            <View style={authStyles.dontHaveAccountContainer}>
              <Text style={authStyles.dontHaveAccountText}>
                Already have an account?
              </Text>
              <TouchableOpacity onPress={() => navigate.navigate('Login')}>
                <Text style={authStyles.SignUpText}> Login</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
};

export default SignUp;
