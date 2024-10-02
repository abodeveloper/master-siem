import { Col, Row } from 'antd';
import ApiService from 'api/ApiService';
import { MapMethods } from 'api/Methods';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import { get, isArray, isEmpty } from 'lodash';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';

import useOptions from 'hooks/api/useOptions';
import { useEffect, useState } from 'react';
import { Image, Layer, Line, Stage, Text } from 'react-konva';

const useImage = (src) => {
  const [image, setImage] = useState(null);

  useEffect(() => {
    const img = new window.Image();
    img.src = src;
    img.onload = () => {
      setImage(img);
    };
  }, [src]);

  return image;
};

const MapElement = ({ element, icons, onUpdate }) => {
  const icon = icons.find((i) => i.imageid == element.iconid_off);

  if (!icon) return null;

  const iconSrc = `data:image/png;base64,${icon.image}`;
  const image = useImage(iconSrc);

  if (!image) return null;

  const handleDragEnd = (e) => {
    const newX = e.target.x(); // Yangilangan x
    const newY = e.target.y(); // Yangilangan y
    onUpdate(element.selementid, newX, newY); // Yangilash funksiyasini chaqirish
  };

  return (
    <>
      <Image
        x={element.x}
        y={element.y}
        image={image}
        draggable // Draggable xususiyati
        onDragEnd={handleDragEnd} // Joylashuvni yangilash
        offsetX={20}
        offsetY={20}
        draggable={true}
      />
      <Text
        x={element.x}
        y={element.y + 30} // Matnni rasmning pastida ko'rsatish
        text={`X: ${element.x}, Y: ${element.y}`} // Kordinatalarni ko'rsatish
        fontSize={12}
        fill="black"
      />
    </>
  );
};

const MapLink = ({ link, elements }) => {
  const selement1 = elements.find((e) => e.selementid === link.selementid1);
  const selement2 = elements.find((e) => e.selementid === link.selementid2);

  if (!selement1 || !selement2) return null; // Agar element topilmasa, chizmaslik

  // Chiziqning qalinligi va uslubini drawtype ga qarab belgilash
  let strokeWidth = 2; // standart qalinlik
  let dash = []; // uzuk uslub

  switch (link.drawtype) {
    case 0: // chiziq
      strokeWidth = 2;
      dash = [];
      break;
    case 2: // qalin chiziq
      strokeWidth = 4;
      dash = [];
      break;
    case 3: // nuqta chiziq
      strokeWidth = 2;
      dash = [5, 5]; // 5px nuqta, 5px bo'shliq
      break;
    case 4: // uzuk chiziq
      strokeWidth = 2;
      dash = [10, 5]; // 10px chiziq, 5px bo'shliq
      break;
    default:
      strokeWidth = 2;
      dash = [];
      break;
  }

  return (
    <Line
      points={[selement1.x, selement1.y, selement2.x, selement2.y]}
      strokeWidth={strokeWidth}
      dash={dash}
      stroke={`#${link.color}`} // Rangni API orqali olasiz
    />
  );
};

const StyledPage = styled.div``;

const UpdateMapTopologyPage = () => {
  const { t } = useTranslation();
  const { id } = useParams();

  const updateElement = useQuery({
    queryKey: ['map-one', id],
    queryFn: () =>
      ApiService.AnyRequest(MapMethods.mapGet, {
        sysmapids: id,
        selectSelements: 'extend',
        selectLinks: 'extend',
        selectUsers: 'extend',
        selectUserGroups: 'extend',
        selectShapes: 'extend',
        selectLines: 'extend'
      }),
    select: (response) => {
      if (isArray(response) && !isEmpty(response)) {
        return response[0];
      }
      return null;
    }
  });

  const { data: icons } = useOptions({
    method: 'image.get',
    params: {
      output: 'extend',
      select_image: true,
      sysmapid: id
    }
  });

  if (!icons) {
    return <div>{t('Loading icons...', { ns: 'monitoring' })}</div>;
  }

  const handleUpdateElementPosition = (elementId, newX, newY) => {
    console.log(`Element ID: ${elementId}, New X: ${newX}, New Y: ${newY}`);

    // API chaqiruvini yuborish
    ApiService.updateElementPosition(elementId, { x: newX, y: newY })
      .then((response) => {
        console.log('Element position updated successfully:', response);
      })
      .catch((error) => {
        console.error('Error updating element position:', error);
      });
  };

  return (
    <StyledPage>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <CustomTitle>{t('Network maps', { ns: 'monitoring' })}</CustomTitle>
        </Col>
        <Col span={24}>
          <Stage width={window.innerWidth} height={window.innerHeight}>
            <Layer>
              {get(updateElement, 'data.links', []).map((link) => (
                <MapLink
                  key={link.linkid}
                  link={link}
                  elements={get(updateElement, 'data.selements', [])}
                />
              ))}
              {get(updateElement, 'data.selements', []).map((element) => (
                <MapElement
                  key={element.selementid}
                  element={element}
                  icons={icons}
                  onUpdate={handleUpdateElementPosition} // Funksiyani uzatish
                />
              ))}
            </Layer>
          </Stage>
        </Col>
      </Row>
    </StyledPage>
  );
};

export default UpdateMapTopologyPage;
