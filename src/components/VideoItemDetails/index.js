import {Component} from 'react'
import Loader from 'react-loader-spinner'
import {BiLike, BiDislike} from 'react-icons/bi'
import {GiSave} from 'react-icons/gi'
import {formatDistanceToNow} from 'date-fns'
import Cookies from 'js-cookie'
import {FaHome, FaFire, FaGamepad, FaSave} from 'react-icons/fa'

import ReactPlayer from 'react-player'
import {Link} from 'react-router-dom'
import {ThemeContext} from '../../context/ThemeProvider'
import {SavedVideosContext} from '../../context/SavedVideosProvider'

import Header from '../Header'

import {
  VideoDetailsCon,
  FailureCon,
  RetryButton,
  SideBar,
  PlayerWrapper,
  VideoTitle,
  ActionButton,
  ChannelLogo,
  ChannelSection,
  PublishedTime,
  Description,
} from './StyledComponent'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}
class VideoItemDetails extends Component {
  state = {
    videoDetails: {},
    apiStatus: apiStatusConstants.initial,
    isLiked: false,
    isDisliked: false,
  }

  componentDidMount() {
    this.getVideoDetails()
  }

  getVideoDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {params} = this.props
    const {id} = params
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/videos/${id}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(apiUrl, options)
    if (response.ok === true) {
      const data = await response.json()
      const videoDetails = {
        id: data.video_details.id,
        title: data.video_details.title,
        videoUrl: data.video_details.video_url,
        thumbnailUrl: data.video_details.thumbnail_url,
        channel: {
          name: data.video_details.channel.name,
          profileImageUrl: data.video_details.channel.profile_image_url,
          subscriberCount: data.video_details.channel.subscriber_count,
        },
        viewCount: data.video_details.view_count,
        publishedAt: data.video_details.published_at,
        description: data.video_details.description,
      }
      this.setState({
        videoDetails,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onClickRetry = () => {
    this.getVideoDetails()
  }

  toggleLike = () => {
   this.setState(prev => ({
     isLiked: !prev.isLiked,
     isDisliked: prev.isLiked ? false : prev.isDisliked
   }))
 }


  toggleDisLike = () => {
    this.setState(prev => ({
      isDisliked: !prev.isLiked,
      isLiked: prev.isDisliked ? false : prev.isLiked
    }))
  }

  renderSuccessView = (isDarkMode, savedVideos, addSaveVideo) => {
    const {videoDetails, isLiked, isDisliked} = this.state
    const {
      id,
      title,
      videoUrl,
      thumbnailUrl,
      channel,
      viewCount,
      publishedAt,
      description,
    } = videoDetails
    const isSaved = savedVideos.some(video => video.id === id)
    const onSaveTaggle = () => {
      addSaveVideo(videoDetails)
    }

    return (
      <VideoDetailsCon isDarkMode={isDarkMode} data-testid="videoItemDetails">
        <img src={thumbnailUrl} alt="video thumbnail" />
        <PlayerWrapper>
          <ReactPlayer url={videoUrl} />
        </PlayerWrapper>
        <VideoTitle isDarkMode={isDarkMode}>{title}</VideoTitle>
        <p isDarkMode={isDarkMode}>{viewCount}</p>
        <PublishedTime isDarkMode={isDarkMode}>
          {formatDistanceToNow(new Date(publishedAt), {
            addSuffix: true,
          })}
        </PublishedTime>
        <div>
          <ActionButton
            isActive={isLiked}
            type="button"
            onClick={this.toggleLike}
          >
            <BiLike /> Like
          </ActionButton>

          <ActionButton
            isActive={isDisliked}
            type="button"
            onClick={this.toggleDisLike}
          >
            <BiDislike /> Dislike
          </ActionButton>

          <ActionButton type="button" onClick={onSaveTaggle} isActive={isSaved}>
            <GiSave />
            {isSaved ? 'Saved' : 'Save'}
          </ActionButton>
        </div>
        <hr />
        <ChannelSection>
          <ChannelLogo src={channel.profileImageUrl} alt="channel logo" />
          <h1>{channel.name}</h1>
          <p>{channel.subscriberCount}</p>
          <Description isDarkMode={isDarkMode}>{description}</Description>
        </ChannelSection>
      </VideoDetailsCon>
    )
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderFailureView = isDarkMode => (
    <FailureCon>
      <img
        src={
          isDarkMode
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
        }
        alt="failure view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>
        We are having some trouble to complete your request. Please try again
      </p>
      <RetryButton
        type="button"
        onClick={this.onClickRetry}
        isDarkMode={isDarkMode}
      >
        Retry
      </RetryButton>
    </FailureCon>
  )

  render() {
    const {apiStatus} = this.state
    return (
      <ThemeContext.Consumer>
        {({isDarkMode}) => (
          <SavedVideosContext.Consumer>
            {({addSaveVideo, savedVideos}) => (
              <div>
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
                <VideoDetailsCon isDarkMode={isDarkMode}>
                  {apiStatus === apiStatusConstants.inProgress &&
                    this.renderLoader()}
                  {apiStatus === apiStatusConstants.failure &&
                    this.renderFailureView(isDarkMode)}
                  {apiStatus === apiStatusConstants.success &&
                    this.renderSuccessView(
                      isDarkMode,
                      addSaveVideo,
                      savedVideos,
                    )}
                </VideoDetailsCon>
              </div>
            )}
          </SavedVideosContext.Consumer>
        )}
      </ThemeContext.Consumer>
    )
  }
}

export default VideoItemDetails
