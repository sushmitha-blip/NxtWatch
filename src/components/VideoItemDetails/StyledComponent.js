import styled from 'styled-components'

export const VideoDetailsCon = styled.div`
  background-color: ${props => (props.isDarkMode ? '#0f0f0f' : '#f9f9f9')}
  padding: 20px;
  min-height: 100vh;
  color: ${props => (props.isDarkMode ? '#ffffff' : '#212121')}
`
export const FailureCon = styled.div`
  display: flex;
  flex-direction: column;
  justify-conntent: center;
  align-items: center;
  height: 60vh;`

export const RetryButton = styled.button`
  color: ${props => (props.isDarkMode ? '#ffffff' : '#212121')}
  border: #1e293b;
  padding: 10px;
  border-width: 2px;
  font-size: 24px;
  font-family: 'Roboto'
  `
export const PlayerWrapper = styled.div`
  width: 100%;
  max-width: 100%;
  margin-bottom: 20px;
  `
export const VideoTitle = styled.h1`
  color: ${props => (props.isDarkMode ? '#ffffff' : '#212121')}
  font-size: 24px;
  font-family: 'Roboto'`

export const ActionButton = styled.button`
  background: transparent;
  border: none;
  color: ${props => (props.isActive ? '#2563eb' : '#64748b')};
  font-weight: bold;
  cursor: pointer;
  `
export const ChannelLogo = styled.img`
  width: 50px;
  height: 50px;
  margin: 10px;
  `
export const ChannelSection = styled.div`
  display: flex;
  margin: 10px;
  align-items: center;`

export const Description = styled.p`
  font-size: 24px;
  color: '#ffffff';
  line-height: 1.6;
  `
export const SideBar = styled.div`
  background-color: ${props => (props.isDarkMode ? '#181818 ' : '#f9f9f9')}
  padding: 20px;
  width: 300px;
  display: flex;`

export const PublishedTime = styled.p`
  display: block;
  color: ${props => (props.isDarkMode ? '#ffffff' : '#212121')};
  margin:8px;`
