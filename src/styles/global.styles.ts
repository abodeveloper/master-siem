import { createGlobalStyle } from 'styled-components';

import InterRegularTtf from 'styles/fonts/Inter/static/Inter-Regular.ttf';

export default createGlobalStyle`

  .ant-menu-vertical {
    border-radius: 8px !important;
    border: 1px solid ${(props) => props.theme.colors.borderActionNormal} !important;
    box-shadow:
      0px 10px 16px -3px rgba(20, 21, 26, 0.08),
      0px 3px 6px -2px rgba(20, 21, 26, 0.05) !important;

    li {
      border-radius: 8px !important;
      color: ${(props) => props.theme.colors.textBaseSecondary} !important;
      font-size: 14px;
      font-weight: 400;
      line-height: 20px; 
      letter-spacing: -0.07px;
      width: 100%;

      .ant-menu-submenu-title{
        border-radius: 8px !important;
        color: ${(props) => props.theme.colors.textBaseSecondary} !important;
      }
    }

    .ant-menu-item-selected{
      color: ${(props) => props.theme.colors.textBasePrimary} !important;
      font-weight: bold;
    }
  }

  .ant-dropdown {
    .ant-dropdown-menu {
      top: 10px;
      border-radius: 12px;
      border: 1px solid ${(props) => props.theme.colors.borderActionNormal};
      box-shadow: 0px 10px 16px -3px rgba(20, 21, 26, 0.08), 0px 3px 6px -2px rgba(20, 21, 26, 0.05);
      .ant-dropdown-menu-item {
         border-radius: 10px;
         padding: 8px;
        .ant-dropdown-menu-item-icon{
           display: inline-block;
           width: 20px;
           height: 20px;
           color: ${(props) => props.theme.colors.iconBaseSecondary};
           margin-right: 8px;
        }
        .ant-dropdown-menu-title-content{
          color: ${(props) => props.theme.colors.textBasePrimary};
          font-size: 14px;
          font-weight: 400;
          line-height: 20px; 
          letter-spacing: -0.07px;

          .active-lang{
            font-weight: bold !important;
          }
        }

        .user{
          display: flex;

          .left{
            height: 100%;
            margin-right: 8px;
            .avatar{
              display: inline-block;
              width: 40px;
              height: 40px;
              color: ${(props) => props.theme.colors.iconBaseSecondary};
            }
          }
          .right{
            height: 100%;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            .username{
                color: ${(props) => props.theme.colors.textBasePrimary};
                font-size: 14px;
                font-style: normal;
                font-weight: 600;
                line-height: 20px; 
                letter-spacing: -0.07px;
            }
            .role{
                color: ${(props) => props.theme.colors.textBaseTertiary};
                font-size: 12px;
                font-weight: 400;
                line-height: 16px;
            }
          }
        }
      }
      .ant-dropdown-menu-item-divider{
        background-color: ${(props) => props.theme.colors.borderActionNormal};
      }
    }
  }

  .ant-form-item {
    margin-bottom: 0;
    .ant-form-item-label{
      padding: 0;
      margin-bottom: 8px;
      label {
        height: inherit !important;
        font-size: 14px;
        font-weight: 600;
        line-height: 20px; 
        letter-spacing: -0.07px;
      }
    }
    .ant-form-item-control-input{
      .ant-form-item-control-input-content{
        .ant-input-affix-wrapper{
          padding: 10px 12px;
          border-radius: 10px;
          .ant-input-prefix{
            svg{
              font-size: 15px;
              margin-right: 8px;
            }
          }
          .ant-input-suffix{
            svg{
              font-size: 15px;
              margin-left: 8px;
            }
          }
          input{
            font-size: 16px;
            font-weight: 400;
            line-height: 20px;
            letter-spacing: -0.07px;
          }
        }
      }
    }
  }

  .ant-picker-presets {

    .ant-picker-presets-container{
    }

    .ant-picker-presets-item {
  
      border-radius: 4px;
      padding: 4px 8px; 

      &.active {
        background: ${({ theme }) => theme.colors.colorPrimary};
        color: #fff;
      }
    }
  }
  
   @font-face {
    font-family: 'Inter';
    font-weight: normal;
    font-style: normal;
    font-display: swap;
    src: url(${InterRegularTtf}) format('truetype');
  }

  body {
     font-family: 'Inter', sans-serif;
  }


`;
