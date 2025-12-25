import {Component} from 'react'
import Loader from 'react-loader-spinner'

import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'

import {FaHome, FaFire, FaGamepad, FaSave} from 'react-icons/fa'
import Header from '../Header'
import {SavedVideosContext} from '../../context/SavedVideosProvider'

import {
  HomeCon,
  VideoList,
  VideoItem,
  SideBar,
  VideoThumbnail,
  FailureCon,
  RetryButton,
} from './StyledComponent'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}
class Gaming extends Component {
  state = {
    videosListGaming: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getGamingVideos()
  }

  getGamingVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/videos/gaming'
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
        viewCount: video.view_count,
      }))
      this.setState({
        videosListGaming: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  onClickRetry = () => this.getGamingVideos()

  renderFailureView = isDarkMode => (
    <FailureCon isDark={isDarkMode}>
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png"
        alt="failure view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>
        We are having some trouble to complete your request. Please try again
      </p>
      <RetryButton type="button" onClick={this.onClickRetry}>
        Retry
      </RetryButton>
    </FailureCon>
  )

  renderGamingVideosList = isDarkMode => {
    const {videosListGaming} = this.state
    return (
      <VideoList>
        {videosListGaming.map(video => (
          <VideoItem key={video.id} isDark={isDarkMode}>
            <Link to={`videos/${video.id}`}>
              <VideoThumbnail src={video.thumbnailUrl} alt="video thumbnail" />
              <p>{video.title}</p>
              <p>{video.viewCount}</p>
            </Link>
          </VideoItem>
        ))}
      </VideoList>
    )
  }

  renderAllContents = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return this.renderLoader()
      case apiStatusConstants.success:
        return this.renderGamingVideosList()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return (
      <SavedVideosContext.Consumer>
        {value => {
          const {isDarkMode} = value

          return (
            <HomeCon isDark={isDarkMode} data-testid="gaming">
              <Header />
              <SideBar isDark={isDarkMode}>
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
              <div
                className={isDarkMode ? 'dark' : 'light'}
                data-testid="trending"
              >
                <FaGamepad />
                <h1>Gaming</h1>
                {this.renderAllContents(isDarkMode)}
              </div>
            </HomeCon>
          )
        }}
      </SavedVideosContext.Consumer>
    )
  }
}

export default Gaming
