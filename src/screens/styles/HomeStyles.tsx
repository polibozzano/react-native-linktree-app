import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: 'transparent',
    paddingHorizontal: 24,
    paddingTop: 32,
    maxWidth: 450,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 12,
  },
  title: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 4,
  },
  subtitle: {
    color: '#BE123C',
    fontSize: 18,
    fontWeight: '300',
    marginBottom: 2,
  },
  text: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '300',
    marginBottom: 6,
  }
});