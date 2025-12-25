import {Component} from 'react'
import {formatDistanceToNow} from 'date-fns'
import {Link} from 'react-router-dom'
import {FaHome, FaFire, FaGamepad, FaSave} from 'react-icons/fa'

import {ThemeContext} from '../../context/ThemeProvider'
import {SavedVideosContext} from '../../context/SavedVideosProvider'
import Header from '../Header'
import {
  SavedContainer,
  SideBar,
  SavedList,
  SaveCard,
  PublishedTime,
  Thumbnail,
  VideoInfo,
} from './StyledComponent'

class SavedVideos extends Component {
  renderSavedVideoContent = isDarkMode => {
    const {savedVideos} = this.context

    if (savedVideos.length === 0) {
      return (
        <div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
            alt="no saved videos"
          />
          <h1>No saved videos found</h1>
          <p>You can save your videos while watching them</p>
        </div>
      )
    }

    return (
      <SavedList>
        {savedVideos.map(video => (
          <Link key={video.id} to={`/videos/${video.id}`}>
            <SaveCard>
              <Thumbnail src={video.thumbnailUrl} alt="video thumbnail" />
              <VideoInfo>
                <h1>{video.title}</h1>
                <p>{video.channel.name}</p>
                <p>{video.viewCount}</p>
                <PublishedTime isDark={isDarkMode}>
                  {formatDistanceToNow(new Date(video.publishedAt), {
                    addSuffix: true,
                  })}
                </PublishedTime>
              </VideoInfo>
            </SaveCard>
          </Link>
        ))}
      </SavedList>
    )
  }

  render() {
    return (
      <ThemeContext.Consumer>
        {value => {
          const {isDarkMode} = value
          return (
            <SavedContainer isDark={isDarkMode}>
              <SavedVideosContext.Consumer>
                <Header />
                <SideBar isDark={isDarkMode}>
                  <ul>
                  <li>
                    <Link to="/">
                      Home
                      <FaHome />
                    </Link>
                  </li>

                  <li>
                    <Link to="/trending">
                      Trending
                      <FaFire />
                    </Link>
                  </li>

                  <li>
                    <Link to="/gaming">
                      Gaming
                      <FaGamepad />
                    </Link>
                  </li>

                  <li>
                    <Link to="/saved-videos">
                      Saved videos
                      <FaSave />
                    </Link>
                  </li></ul>

                  <div>
                    <h1>CONTACT US</h1>
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                      alt="facebook logo"
                    />
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                      alt="twitter logo"
                    />
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                      alt="linked in logo"
                    />
                    <p>
                      Enjoy! Now you can see your channels and recommendations!
                    </p>
                  </div>
                </SideBar>
                <div isDark={isDarkMode}>
                  <FaSave />
                  <h1>Saved Videos</h1>
                </div>
                {this.renderSavedVideoContent(isDarkMode)}
              </SavedVideosContext.Consumer>
            </SavedContainer>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}
SavedVideos.contextType = SavedVideosContext
export default SavedVideos
