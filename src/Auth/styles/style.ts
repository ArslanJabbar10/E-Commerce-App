import { StyleSheet } from 'react-native';
import { normalize } from '../../utils';

export const authStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6FA',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingTop: 20,
  },
  card: {
    width: '100%',
    height: '93%',
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: normalize(20),
    borderTopRightRadius: normalize(20),
    padding: normalize(24),
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 20,
    elevation: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: normalize(24),
    textAlign: 'center',
    color: '#222',
  },
  inputWrapper: {
    marginBottom: normalize(20),
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#444',
  },
  input: {
    height: normalize(50),
    borderRadius: normalize(12),
    borderWidth: 1,
    borderColor: '#E0E0E0',
    paddingHorizontal: normalize(15),
    fontSize: 16,
    backgroundColor: '#FAFAFA',
  },
  inputError: {
    borderColor: '#FF4D4F',
  },
  errorText: {
    marginTop: normalize(6),
    fontSize: 12,
    color: '#FF4D4F',
  },
  errorCredentials: {
    marginTop: normalize(6),
    fontSize: 13,
    textAlign: 'center',
    color: '#FF4D4F',
  },
  button: {
    marginTop: 10,
    height: normalize(50),
    borderRadius: normalize(12),
    backgroundColor: '#4F46E5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  dontHaveAccountText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  SignUpText: {
    fontSize: 13,
    color: '#948ff9',
    lineHeight: 18,
    fontWeight: '600',
  },
  dontHaveAccountContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
});
