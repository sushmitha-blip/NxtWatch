import styled from 'styled-components'

const NotFoundCon = styled.div`
  padding: 10px;
  margin: 5px;
  border: 2px solid;
  background-color: ${props => (props.isDark ? '#181818' : '#f9f9f9')};
  color: ${props => (props.isDark ? '#f1f5f9' : '#181818')};
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  `
export default {NotFoundCon}
