import styled from 'styled-components'

export const VideoInfo = styled.div`
  margin:8px;
`
export const Thumbnail = styled.img`
  width: 100%;
  border-radius: 5px;
`
export const SaveCard = styled.li`
  width: 300%;
  margin:8px;
  background-color: transparent;
`
export const SavedList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  padding: 0px;
`
export const SideBar = styled.nav`
  background-color: ${props => (props.isDark ? '#181818' : '#f9f9f9')}
  padding: 20px;
  width: 300px;
  display: flex;`

export const SavedContainer = styled.div`
  background-color: ${props => (props.isDark ? '#0f0f0f' : '#f9f9f9')};
  color: ${props => (props.isDark ? '#ffffff' : '#212121')};
  display: flex;
  min-height: 100vh;`

export const PublishedTime = styled.p`
  display: block;
  color: ${props => (props.isDark ? '#ffffff' : '#212121')};
  margin:8px;`
