import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F4F6FF',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#3D3B8E',
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#3D3B8E',
    padding: 10,
    borderRadius: 8,
    marginRight: 10,
    backgroundColor: 'white',
  },
  goalItem: {
    padding: 15,
    marginVertical: 8,
    borderRadius: 8,
    backgroundColor: '#3D3B8E',
  },
  goalText: {
    color: 'white',
    fontSize: 16,
  },
});