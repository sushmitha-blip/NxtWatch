import styled from 'styled-components'

export const LoginCon = styled.div`
  background-color: ${props => (props.isDark ? '#181818' : '#f9f9f9')};
  color: ${props => (props.isDark ? '#f1f5f9' : '#181818')};
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
`
export const Input = styled.input`
  padding: 10px;
  margin: 5px;
  border: 2px solid;
  `
export const SubmitButton = styled.button`
  padding: 10px;
  background-color: #4f46e5;
  color: #ffffff;
  cursor: pointer;
  border-radius: 4px;
  font-weight: bold;
  `
export const FormCon = styled.form`
  background-color: ${props => (props.isDark ? '#181818' : '#f9f9f9')};
  padding: 30px;
  border-radius: 4px;
  display: flex;
  flex-direction: column;
`
export const ErrorMessage = styled.p`
   color: #ff0b37;
   font-style: italic;
   font-size: 14px;
   margin-top: 12px;
 `
