import SearchResult from '@/components/Pages/otherPages/SearchResult/SearchResult';
import React, { Suspense } from 'react';

type Props = {
  searchParams: Promise<{
    location?: string;
    startDate?: string;
    endDate?: string;
    guests?: string;
  }>;
};

const SearchResultContent = async ({ searchParams }: Props) => {

  const params = await searchParams;

  const searchValues = {
    location: params.location ?? '',
    startDate: params.startDate ?? '',
    endDate: params.endDate ?? '',
    guests: Number(params.guests ?? 1),
  };

  return (
    <SearchResult searchValues={searchValues} />
  );
};

const Page = ({ searchParams }: Props) => {
  return (
    <div className='mt-[10vh] md:mt-[12vh]'>
      <Suspense fallback={<div>Loading search results...</div>}>
        <SearchResultContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
};

export default Page;