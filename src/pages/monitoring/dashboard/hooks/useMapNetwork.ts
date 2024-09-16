import { useEffect, useRef, useState } from 'react';
import { useMutation } from 'react-query';
import { request } from 'api/request';

const httpPostGeneralMap = (sysmapids: number[]) =>
  request.post('map.get', {
    output: 'extend',
    sortfield: 'name',
    selectSelements: 'extend',
    sysmapids,
    selectLinks: 'extend'
  });

const httpMapImages = (sysmapids: any) =>
  request.post('image.get', {
    output: 'extend',
    select_image: true,
    sysmapids
  });

const httpPostManyMap = () => request.post('map.get', { search: { name: '' } });

const prepareNodes = (map: { links: any; selements: any; images: any }) => {
  const { selements, images } = map;

  return (
    selements?.map((selement: any) => ({
      id: selement.selementid,
      name: selement.label,
      title: selement.label,
      label: selement.label,
      shape: 'image',
      image: `data:image/png;base64,${
        images?.find((i: any) => i.imageid == selement.iconid_off)?.image
      }`,
      size: 20,
      cost: '100$',

      ...selement
    })) || []
  );
};

const prepareEdges = (links: any[]) => {
  if (!Array.isArray(links)) {
    return [];
  }

  return links.map((link, i) => ({
    color: link.color,
    from: link.selementid1,
    to: link.selementid2
    // ...link,
  }));
};

const useMapNetwork = () => {
  const endpointDone = useRef(false);
  const [images, setImages] = useState([]);
  const { data, mutate, mutateAsync, isPending, ...rest } = useMutation({
    mutationFn: httpPostGeneralMap
  });

  const sysmapState = useMutation({
    mutationFn: httpPostManyMap,
    mutationKey: ['post-many-map']
  });

  useEffect(() => {
    if (endpointDone.current) return;

    (async () => {
      const data = await httpPostManyMap();

      const sysmapids = ((!Array.isArray(data) ? [] : data) as any[]).map((item) =>
        parseInt(item.sysmapid, 10)
      );

      const images: any = await httpMapImages(sysmapids);
      await setImages(images);

      mutate(sysmapids);
      endpointDone.current = true;
    })();
  }, [sysmapState, mutate]);

  //   @ts-ignore
  const nodes = prepareNodes(
    rest.isSuccess && Array.isArray(data) && data.length > 0
      ? { links: data[0].links, selements: data[0].selements, images: images }
      : { links: [], selements: [], images: images }
  );

  //   @ts-ignore
  const edges = prepareEdges(data?.[0].links);

  return {
    data: {
      nodes,
      edges
    },
    isPending,
    isLoading: false
  };
};

export default useMapNetwork;
