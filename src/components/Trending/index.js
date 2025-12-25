import {Component} from 'react'
import Loader from 'react-loader-spinner'

import {Link} from 'react-router-dom'
import {formatDistanceToNow} from 'date-fns'
import {FaHome, FaFire, FaGamepad, FaSave} from 'react-icons/fa'

import Cookies from 'js-cookie'
import {ThemeContext} from '../../context/ThemeProvider'

import Header from '../Header'
import {
  HomeCon,
  VideoList,
  VideoItem,
  SideBar,
  PublishedTime,
  VideoThumbnail,
  FailureCon,
  RetryButton,
} from './StyledComponent'

const apiStatusConstants = {
  INITIAL: 'INITIAL',
  IN_PROGRESS: 'IN_PROGRESS',
  SUCCESS: 'SUCCESS',
  FAILURE: 'FAILURE',
}
class Trending extends Component {
  state = {
    videosListTrending: [],
    apiStatus: apiStatusConstants.INITIAL,
  }

  componentDidMount() {
    this.getTrendingVideos()
  }

  getTrendingVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.IN_PROGRESS})
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/videos/trending'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(apiUrl, options)
    if (response.ok === true) {
      const data = await response.json()
      const updatedData = data.videos.map(video => ({
        id: video.id,
        title: video.title,
        thumbnailUrl: video.thumbnail_url,
        channel: {
          name: video.channel.name,
          profileImageUrl: video.channel.profile_image_url,
        },
        viewCount: video.view_count,
        publishedAt: video.published_at,
      }))
      this.setState({
        videosListTrending: updatedData,
        apiStatus: apiStatusConstants.SUCCESS,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.FAILURE})
    }
  }

  onClickRetry = () => this.getTrendingVideos()

  renderTrendingVideosList = isDark => {
    const {videosListTrending} = this.state
    return (
      <VideoList>
        {videosListTrending.map(video => (
          <VideoItem key={video.id} isDark={isDark}>
            <Link to={`videos/${video.id}`}>
              <VideoThumbnail src={video.thumbnailUrl} alt="video thumbnail" />
              <p>{video.title}</p>
              <p>{video.channel.name}</p>
              <p>{video.viewCount}</p>
              <PublishedTime isDark={isDark}>
                {formatDistanceToNow(new Date(video.publishedAt), {
                  addSuffix: true,
                })}
              </PublishedTime>
            </Link>
          </VideoItem>
        ))}
      </VideoList>
    )
  }

  render() {
    const {apiStatus} = this.state
    return (
      <ThemeContext.Consumer>
        {({isDarkMode}) => (
          <HomeCon isDark={isDarkMode}>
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
                </li>
              </ul>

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
                <p>Enjoy! Now you can see your channels and recommendations!</p>
              </div>
            </SideBar>
            <div
              className={isDarkMode ? 'dark' : 'light'}
              data-testid="trending"
            >
              <FaFire />
              <p>Trending</p>
            </div>
            {apiStatus === apiStatusConstants.IN_PROGRESS && (
              <div className="loader-container" data-testid="loader">
                <Loader
                  type="ThreeDots"
                  color="#ffffff"
                  height="50"
                  width="50"
                />
              </div>
            )}

            {apiStatus === apiStatusConstants.FAILURE && (
              <FailureCon>
                <img
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png"
                  alt="failure view"
                />
                <h1>Oops! Something Went Wrong</h1>
                <p>
                  We are having some trouble to complete your request. Please
                  try again
                </p>
                <RetryButton type="button" onClick={this.onClickRetry}>
                  Retry
                </RetryButton>
              </FailureCon>
            )}
            {apiStatus === apiStatusConstants.SUCCESS &&
              this.renderTrendingVideosList(isDarkMode)}
          </HomeCon>
        )}
      </ThemeContext.Consumer>
    )
  }
}

export default Trending
