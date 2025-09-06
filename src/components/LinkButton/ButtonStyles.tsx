import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  button: {
    backgroundColor: '#09090B', 
    borderWidth: 1,
    borderRadius: 12,
    borderColor: '#2A2A33',
    paddingVertical: 16,
    paddingHorizontal: 24,
    marginVertical: 12,
    marginHorizontal: 24,
  },
  pressed: {
    opacity: 0.8,
  },
  hover: {
    backgroundColor: '#18181B',
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});