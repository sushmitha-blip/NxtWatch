import styled from 'styled-components'

export const VideoList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  padding: 0px;
`
export const SideBar = styled.nav`
  background-color: ${props => (props.isDarkMode ? '#181818 ' : '#f9f9f9')}
  padding: 20px;
  width: 300px;
  display: flex;`

export const VideoItem = styled.li`
  width: 300px;
  padding: 20px;
  background-color: ${props => (props.isDarkMode ? '#181818' : '#f9f9f9')}
`
export const VideoThumbnail = styled.img`
  width: 100%;
  border-radius: 5px;
`
export const BannerTitle = styled.p`
  color: ${props => (props.isDarkMode ? '#ffffff' : '#212121')}
  font-size: 24px;
  font-family: 'Roboto'`

export const HomeCon = styled.div`
  background-color: ${props => (props.isDarkMode ? '#181818' : '#f9f9f9')}
  padding: 20px;
  min-height: 100vh;
  color: '#181818 ';
`
export const SearchCon = styled.div`
  background-color: ${props => (props.isDarkMode ? '#0f0f0f' : '#f9f9f9')}
  padding: 20px;
  min-height: 100vh;
`
export const Banner = styled.div`
  background-color: ${props => (props.isDarkMode ? '#0f0f0f' : '#f9f9f9')}
  padding: 20px;
  background-image: url(https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png);
  background-size: cover;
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
  color: ${props => (props.isDarkMode ? '#ffffff' : '#212121')};
  border: #1e293b;
  padding: 10px;
  border-width: 2px;
  font-size: 24px;
  font-family: 'Roboto'
  `
export const CloseButton = styled.button`
  border: #1e293b;
  padding: 10px;
  `
export const SearchButton = styled.button`
  padding: 10px;
  border-width: 2px;
  `
export const ChannelLogo = styled.img`
  width: 50px;
  height: 50px;
  margin: 10px;
  `
export const PublishedTime = styled.p`
  display: block;
  color: ${props => (props.isDarkMode ? '#ffffff' : '#212121')};
  margin:8px;`
