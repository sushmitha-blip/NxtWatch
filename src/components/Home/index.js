import {Component} from 'react'

import {Link} from 'react-router-dom'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import {FaSearch, FaHome, FaFire, FaGamepad, FaSave} from 'react-icons/fa'
import {IoClose} from 'react-icons/io5'

import {formatDistanceToNow} from 'date-fns'
import {ThemeContext} from '../../context/ThemeProvider'
import Header from '../Header'
import {
  HomeCon,
  Banner,
  BannerTitle,
  CloseButton,
  SearchButton,
  SearchCon,
  VideoList,
  VideoItem,
  PublishedTime,
  SideBar,
  VideoThumbnail,
  ChannelLogo,
  FailureCon,
  RetryButton,
} from './StyledComponent'

const apiStatusConstants = {
  INITIAL: 'INITIAL',
  IN_PROGRESS: 'IN_PROGRESS',
  SUCCESS: 'SUCCESS',
  FAILURE: 'FAILURE',
  NO_RESULTS: 'NO_RESULTS',
}

class Home extends Component {
  state = {
    videosList: [],
    searchInput: '',
    apiStatus: apiStatusConstants.INITIAL,
    showBanner: true,
  }

  componentDidMount() {
    this.getVideos()
  }

  getVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.IN_PROGRESS})
    const jwtToken = Cookies.get('jwt_token')
    const {searchInput} = this.state
    const apiUrl = `https://apis.ccbp.in/videos/all?search=${searchInput}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(apiUrl, options)
    if (response.ok) {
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
        videosList: updatedData,
        apiStatus: apiStatusConstants.SUCCESS,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.FAILURE})
    }
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onClickSearch = () => {
    this.getVideos()
  }

  onClickRetry = () => {
    this.getVideos()
  }

  onCloseBanner = () => {
    this.setState({showBanner: false})
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderFailureView = () => (
    <FailureCon>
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

  renderNoVideosView = () => (
    <FailureCon>
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
        alt="no videos"
      />
      <h1>No Search results found</h1>
      <p>Try different key words or remove search filters</p>
      <RetryButton type="button" onClick={this.onClickRetry}>
        Retry
      </RetryButton>
    </FailureCon>
  )

  renderSuccessView = isDarkMode => {
    const {videosList} = this.state

    if (videosList.length === 0) {
      return this.renderNoVideosView()
    }

    return (
      <VideoList>
        {videosList.map(video => (
          <VideoItem key={video.id} isDarkMode={isDarkMode}>
            <Link to={`videos/${video.id}`}>
              <VideoThumbnail src={video.thumbnailUrl} alt="video thumbnail" />
              <p>{video.title}</p>
              <ChannelLogo
                src={video.channel.profileImageUrl}
                alt="channel logo"
              />
              <p>{video.channel.name}</p>
              <PublishedTime isDarkMode={isDarkMode}>
                {formatDistanceToNow(new Date(video.publishedAt), {
                  addSuffix: true,
                })}
              </PublishedTime>
              <p>{video.viewCount}</p>
            </Link>
          </VideoItem>
        ))}
      </VideoList>
    )
  }

  renderSwitchView = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.IN_PROGRESS:
        return this.renderLoader()
      case apiStatusConstants.SUCCESS:
        return this.renderSuccessView()
      case apiStatusConstants.FAILURE:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    const {searchInput, showBanner} = this.state
    return (
      <ThemeContext.Consumer>
        {value => {
          const {isDarkMode} = value
          return (
            <HomeCon isDarkMode={isDarkMode} data-testid="home">
              <Header />
              <SideBar isDarkMode={isDarkMode}>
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
                  <p>CONTACT US</p>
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
                  <p>Enjoy! Now to see your channels and recommendations!</p>
                </div>
              </SideBar>
              {showBanner && (
                <Banner data-testid="banner" isDarkMode={isDarkMode}>
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                    alt="nxt watch logo"
                  />
                  <CloseButton
                    type="button"
                    data-testid="close"
                    onClick={this.onCloseBanner}
                  >
                    <IoClose />
                  </CloseButton>
                  <BannerTitle>
                    Buy Nxt Watch Premium prepaid plans with UPI
                  </BannerTitle>
                  <button type="button">GET IT NOW</button>
                </Banner>
              )}
              <SearchCon>
                <input
                  type="search"
                  placeholder="Search"
                  value={searchInput}
                  onChange={this.onChangeSearchInput}
                />
                <SearchButton
                  type="button"
                  data-testid="searchButton"
                  onClick={this.onClickSearch}
                >
                  <FaSearch />
                </SearchButton>
              </SearchCon>
              {this.renderSwitchView()}
            </HomeCon>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}
export default Home
