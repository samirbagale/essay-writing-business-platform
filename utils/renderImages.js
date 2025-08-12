import React from 'react';

import useRole from '@/components/hooks/useRole';
import useOnClickOutside from './handleOutsideClick';

const ImageComponent = ({
  imgSrc,
  writerName,
  writerId,
  positionKey,
  tab = 'writers',
}) => {
  const [showWriterInfo, setShowWriterInfo] = React.useState(false);
  const { userRole, isAllowedForRole } = useRole();

  return (
    <>
      <img
        src={imgSrc}
        style={{
          position: 'absolute',
          left: positionKey != 0 ? `${positionKey * 16}px` : 0,
          height: '24px',
          width: '24px',
          borderRadius: '4px',
          objectFit: 'cover',
          border: '1px solid #FFFFFF',
        }}
        onMouseOver={() => setShowWriterInfo(true)}
        onMouseLeave={() => setShowWriterInfo(false)}
      />
      {showWriterInfo ? (
        <div
          className="writer__info absolute flex items-center bg-white shadow-md rounded-md"
          style={{ top: '-55px', width: '210px', padding: '9px 14px' }}>
          <a
            href={`/${userRole?.replace(' ', '')}/${tab}/profile/${writerId}`}
            className="flex items-center">
            <img
              src={imgSrc}
              style={{
                height: '24px',
                width: '24px',
                borderRadius: '4px',
                marginRight: '8px',
                border: '1px solid #FFFFFF',
              }}
            />
            {writerName}
          </a>
        </div>
      ) : (
        ''
      )}
    </>
  );
};

export default function RenderImages({
  imagesCount,
  imagesData,
  showWritersList,
  setShowWritersList,
  tab = 'writers',
}) {
  const ref = React.useRef();
  useOnClickOutside(ref, () => setShowWritersList(false));
  const { userRole, isAllowedForRole } = useRole();

  return (
    <div className="items-center relative" ref={ref}>
      {imagesData?.map((item, key) => {
        return (
          key < imagesCount && (
            <ImageComponent
              imgSrc={item?.image || '/images/default-profile-picture.svg'}
              writerId={item?.id}
              writerName={item?.name}
              key={item.id}
              positionKey={key}
            />
          )
        );
      })}
      {imagesData?.length > imagesCount &&
        imagesData?.length - imagesCount >= 1 && (
          <>
            <div
              className="cursor-pointer flex items-center justify-center"
              style={{
                height: '24px',
                width: '24px',
                background: `linear-gradient(0deg, rgba(0, 0, 0, 0.64), rgba(0, 0, 0, 0.64)), url('/images/default-profile-picture.svg')`,
                overflow: 'hidden',
                borderRadius: '4px',
                position: 'absolute',
                left: `${imagesCount * 16}px`,
              }}
              onClick={() => setShowWritersList((prev) => !prev)}>
              <div
                className="flex text-center items-center justify-center text-white"
                style={{ lineHeight: '12px', fontSize: '12px' }}>
                +{imagesData?.length - imagesCount}
              </div>
            </div>
            {showWritersList ? (
              <div
                className="writer__lists absolute  bg-white w-[210px] shadow-md rounded-lg border border-grey-300"
                style={{
                  top: 'calc(100% + 20px)',
                  right: '0',
                  width: '210px',
                }}>
                <ul className="mb-0">
                  {imagesData
                    ?.slice(imagesCount, imagesData.length)
                    .map((item) => (
                      <a
                        href={`/${userRole?.replace(' ', '')}/${tab}/profile/${
                          item.id
                        }`}
                        className="block border-b border-grey-300 last:border-0"
                        key={item.id}>
                        <li
                          className="flex items-center text-grey-600"
                          style={{
                            padding: '7px 10px',
                          }}>
                          <img
                            src={
                              item?.image ||
                              '/images/default-profile-picture.svg'
                            }
                            style={{
                              height: '24px',
                              width: '24px',
                              borderRadius: '4px',
                              background: '#f4f7fb',
                              marginRight: '6px',
                            }}
                          />
                          <span className="text-13 text-grey-600 font-semibold">
                            {item.name}
                          </span>
                        </li>
                      </a>
                    ))}
                </ul>
              </div>
            ) : (
              ''
            )}
          </>
        )}
    </div>
  );
}
