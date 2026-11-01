import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface ITopic {
  code?: string;
  name: string;
  description?: string;
}

export interface ICategory {
  categoryName: string;
  topics: ITopic[];
}

export interface ILevel {
  levelNumber: string;
  levelLabel: string;
  levelSlug: string;
  shortCode?: string;
  description?: string;
  categories: ICategory[];
}

export interface ICurriculumData {
  countryCode: string;
  countryName: string;
  subjectSlug: string;
  subjectName: string;
  systemLabel: string;
  description?: string;
  levels: ILevel[];
}

export interface CurriculumResponse {
  available: boolean;
  data?: ICurriculumData;
  countryCode?: string;
  subjectSlug?: string;
  message?: string;
}

export interface CountrySubjectsResponse {
  success: boolean;
  available: boolean;
  countryCode: string;
  count: number;
  data: ICurriculumData[];
}

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "/api",
    timeout: 15000, // 15s timeout prevents premature abort on email & DB operations
    prepareHeaders: (headers) => {
      headers.set("Cache-Control", "no-cache");
      headers.set("Pragma", "no-cache");
      return headers;
    },
  }),
  tagTypes: ["Curriculum", "Subjects", "Resources", "Tutor", "Contact"],
  endpoints: (builder) => ({
    // 1. Fetch Subject Curriculum for a specific country & subject
    getCurriculumSubject: builder.query<
      CurriculumResponse,
      { country: string; subject: string }
    >({
      query: ({ country, subject }) =>
        `/curriculum/?country=${encodeURIComponent(
          country.toLowerCase().trim()
        )}&subject=${encodeURIComponent(subject.toLowerCase().trim())}`,
      providesTags: (_result, _error, { country, subject }) => [
        {
          type: "Curriculum",
          id: `${country.toLowerCase().trim()}-${subject.toLowerCase().trim()}`,
        },
      ],
      keepUnusedDataFor: 60, // 60s cache allows instant tab switches while picking up fresh updates quickly
    }),

    // 2. Fetch all subjects available for a country
    getCountrySubjects: builder.query<CountrySubjectsResponse, string>({
      query: (country) =>
        `/curriculum/?country=${encodeURIComponent(country.toLowerCase().trim())}`,
      providesTags: (_result, _error, country) => [
        { type: "Subjects", id: country.toLowerCase().trim() },
      ],
      keepUnusedDataFor: 60,
    }),

    // 3. Curriculum Resources by country, subject, and level
    getCurriculumResources: builder.query<
      any,
      { country: string; subject: string; level: string }
    >({
      query: ({ country, subject, level }) =>
        `/curriculum-resources/?country=${encodeURIComponent(
          country
        )}&subject=${encodeURIComponent(subject)}&level=${encodeURIComponent(
          level
        )}`,
      providesTags: (_result, _error, { country, subject, level }) => [
        {
          type: "Resources",
          id: `${country}-${subject}-${level}`,
        },
      ],
      keepUnusedDataFor: 3600,
    }),

    // 4. Check Tutor Email uniqueness
    checkTutorEmail: builder.query<{ exists: boolean }, string>({
      query: (email) =>
        `/become-a-tutor/check-email/?email=${encodeURIComponent(email)}`,
      keepUnusedDataFor: 300,
    }),

    // 5. Submit curriculum assessment / enrollment
    submitEnrollment: builder.mutation<any, Record<string, any>>({
      query: (body) => ({
        url: "/curriculum-enrollment/",
        method: "POST",
        body,
      }),
    }),

    // 6. Submit Become a Tutor application
    submitTutorApplication: builder.mutation<any, FormData | Record<string, any>>({
      query: (body) => ({
        url: "/become-a-tutor/",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Tutor"],
    }),

    // 7. Submit Contact Form
    submitContact: builder.mutation<any, Record<string, any>>({
      query: (body) => ({
        url: "/contact/",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Contact"],
    }),

    // 8. Submit Quran Contact Form
    submitQuranContact: builder.mutation<any, Record<string, any>>({
      query: (body) => ({
        url: "/quran-contact/",
        method: "POST",
        body,
      }),
    }),

    // 9. Save / Upsert Curriculum (Admin / Postman tool)
    saveCurriculum: builder.mutation<any, Partial<ICurriculumData>>({
      query: (body) => ({
        url: "/curriculum/",
        method: "POST",
        body,
      }),
      invalidatesTags: (_result, _error, arg) => [
        {
          type: "Curriculum",
          id: `${arg.countryCode?.toLowerCase()}-${arg.subjectSlug?.toLowerCase()}`,
        },
        { type: "Subjects" },
      ],
    }),

    // 10. Delete Curriculum
    deleteCurriculum: builder.mutation<
      any,
      { country: string; subject: string }
    >({
      query: ({ country, subject }) => ({
        url: `/curriculum/?country=${encodeURIComponent(
          country
        )}&subject=${encodeURIComponent(subject)}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, { country, subject }) => [
        {
          type: "Curriculum",
          id: `${country.toLowerCase()}-${subject.toLowerCase()}`,
        },
        { type: "Subjects" },
      ],
    }),
  }),
});

export const {
  useGetCurriculumSubjectQuery,
  useLazyGetCurriculumSubjectQuery,
  useGetCountrySubjectsQuery,
  useGetCurriculumResourcesQuery,
  useCheckTutorEmailQuery,
  useLazyCheckTutorEmailQuery,
  useSubmitEnrollmentMutation,
  useSubmitTutorApplicationMutation,
  useSubmitContactMutation,
  useSubmitQuranContactMutation,
  useSaveCurriculumMutation,
  useDeleteCurriculumMutation,
  usePrefetch,
} = apiSlice;
