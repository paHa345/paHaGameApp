import { AddedWordDirection } from "./store/crosswordSlice";
import { GTSCreatedGameComplexity, GTSCreatedGameType } from "./store/GTSCreateGameSlice";

export const mainMuscleGrourArr = [
  { nameRu: "Бицепс", nameEn: "biceps" },
  { nameRu: "Трицепс", nameEn: "triceps" },
  { nameRu: "Грудь", nameEn: "chest" },
  { nameRu: "Ноги", nameEn: "legs" },
  { nameRu: "Плечи", nameEn: "shoulders" },
  { nameRu: "Спина", nameEn: "back" },
];

export const filterElements = [
  { nameEn: "popular", nameRu: "По популярности", increment: true },
  { nameEn: "raiting", nameRu: "По увеличению рейтинга", increment: true },
  { nameEn: "raiting", nameRu: "По уменьшению рейтинга", increment: false },
  { nameEn: "name", nameRu: "По имени", increment: true },
];

export const coachesFilterElements = [
  { nameEn: "popular", nameRu: "По популярности", increment: true },
  { nameEn: "workoutsArr", nameRu: "Количество тренировок (сначала больше)", increment: false },
  { nameEn: "workoutsArr", nameRu: "Количество тренировок (сначала меньше)", increment: true },
  { nameEn: "name", nameRu: "По имени", increment: true },
];

export const raitingExerciseArr = [
  { nameRu: "1", nameEn: "1" },
  { nameRu: "2", nameEn: "2" },
  { nameRu: "3", nameEn: "3" },
  { nameRu: "4", nameEn: "4" },
  { nameRu: "5", nameEn: "5" },
];

export interface asyncThunkStatus {}

export interface IExercises {}

export interface IComment {
  _id: string | undefined;
  data: Date;
  exerciseId: string | undefined;
  score: number | undefined;
  text: string | undefined;
  userId: { email: string; name: string } | undefined;
}

export interface IExercise {
  _id: string | undefined;
  id: string | undefined;
  name: string | undefined;
  image?: string | undefined;
  isBest: boolean | undefined;
  type: string | undefined;
  raiting: number | undefined;
  video: string | undefined;
  description: string | undefined;
  muscleGroups: string[] | undefined;
  mainGroup: string | undefined;
  mainGroupRu: string | undefined;
  createdUserId?: string | undefined;
  comments: IComment[] | undefined;
  avgUsersRaiting?: string;
}

export interface IWorkout {
  _id: string;
  comments: string;
  date: Date;
  userId:
    | string
    | {
        _id: string;
        email: string;
        name: string;
      };
  studentsIdArr: [
    {
      _id: string;
      email: string;
      name: string;
    },
  ];

  name: string;
  exercisesArr:
    | [
        {
          name: string;
          exercise: { id: string; name: string; _id: string };
          exerciseId: string;
          reps: number;
          sets: number;
          isCompletedArr?: [{ studentId?: string; isCompleted?: boolean }] | [];
        },
      ]
    | [];
}

export interface ICoachesArr {
  coachId: string;
  addRequestId: string;
}

export interface IStudentsArr {
  studentId: string;
  addRequestId: string;
}

export interface IUser {
  _id: string;
  email: string;
  name: string;
  password: string;
  workoutsArr?: IWorkout[];
  exercisesArr?: IExercise[];
  reviewsArr?: String[];
  coachesArr?: ICoachesArr[] | [];
  studentsArr?: IStudentsArr[] | [];
  addToStudentsRequests?: String[];
  requestToCoach?: String[];
  userType?: String;
}

export interface IReqToCoach {
  active: boolean;
  coachId: string;
  userId: string;
  rejectedByCoach?: Boolean;
  _id: string;
}

export interface IStudents {
  studentId: string;
  addRequestId: string;
}

export interface ICoachToList {
  _id: string;
  email: string;
  name: string;
  workoutsCount?: number;
  exercisesArr?: String[];
  studentsArr?: IStudents[];
  requestToCoach?: IReqToCoach[];
}

export interface IResponseUser {
  message: string;
  result: IUser;
}

export interface IResponseArrExercises {
  message: string;
  result?: IExercise[];
}

export interface IResponseOneExercise {
  message: string;
  result?: IExercise;
}

export enum UserType {
  Admin = "admin",
  Coach = "coach",
  User = "user",
}

export interface IAddToStudentsReq {
  userId: {
    _id: string;
    email: string;
    name: string;
  };
  active: boolean;
  rejectedByCoach?: boolean;
  _id: string;
}

export interface IUserSchema {
  email: String;
  name: String;
  password: String;
  userType: UserType;
  workoutsArr?: String[];
  exercisesArr?: String[];
  reviewsArr?: String[];
  coachesArr?: String[];
  studentsArr?: String[];
  addToStudentsRequests?: String[];
  requestToCoach?: String[];
}

export interface IWorkoutSchema {
  comments: String;
  date: Date;
  userId: String;
  studentsIdArr: String[];
  name?: String;
  exercisesArr: [{ name: String; id: String; sets: Number; reps: Number }];
}

export interface IExerciseSchema {
  id: String;
  name: String;
  image?: String;
  imageFile?: File | undefined;
  isBest?: Boolean;
  type: String;
  raiting?: Number;
  muscleGroups: String[];
  video: String;
  description: String;
  mainGroup: String;
  mainGroupRu: String;
  commentsArr?: String[];
  createdUserId?: String;
  avgUsersRaiting?: String;
}

export interface ICommentSchema {
  data: Date;
  score: Number;
  text: String;
  exerciseId: String;
  userId: String;
}

export interface IAddToCoachRequstSchema {
  _id: string;
  userId: String;
  coachId: String;
  active: Boolean;
  rejectedByCoach?: Boolean;
}

export interface ICrossword {
  crosswordObj: {
    key: string;
    value: string;
    number: number;
    row: number;
    paragraph: number;
    paragraphNum?: number;
    inputStatus: number;
    inputValue: number;
    textQuestionStatus: number;
    questionObj: {
      horizontal: {
        value: string;
        questionNumber: number;
        cell: { row: number; col: number };
      } | null;
      vertical: {
        value: string;
        questionNumber: number;
        cell: { row: number; col: number };
      } | null;
    };
    addedWordCell: number;
    addedWordLetter?: string | null;
    addedWordDirectionJbj: {
      horizontal: Boolean;
      vertical: Boolean;
    };
    addedWordArr: {
      direction: AddedWordDirection;
      value?: string;
      addedWordArr: { row: number; col: number; addedLetter?: string }[];
    }[];
  }[][];
}

export interface ICrosswordSchema {
  name: string;
  userId: String;
  isCompleted: boolean;
  changeDate: Date;
  crosswordObj: {
    key: string;
    value: string;
    number: number;
    row: number;
    paragraph: number;
    paragraphNum?: number;
    inputStatus: number;
    inputValue: number;
    textQuestionStatus: number;
    questionObj: {
      horizontal: {
        value: string;
        questionNumber: number;
        cell: { row: number; col: number };
      } | null;
      vertical: {
        value: string;
        questionNumber: number;
        cell: { row: number; col: number };
      } | null;
    };
    addedWordCell: number;
    addedWordLetter?: string | null;
    addedWordDirectionJbj: {
      horizontal: Boolean;
      vertical: Boolean;
    };
    baseCell: {
      horizontal?: { row: number; col: number } | null;
      vertical?: { row: number; col: number } | null;
    };
    addedWordArr: {
      direction: AddedWordDirection;
      value?: string;
      addedWordArr: { row: number; col: number; addedLetter?: string }[];
    }[];
  }[][];
  questionsArr: {
    direction: AddedWordDirection;
    value: string;
    questionNumber: number;
    cell: { row: number; col: number };
  }[];
  answersArr: {
    row: number;
    col: number;
    addedWordArr: {
      direction: AddedWordDirection;
      value: string;
    }[];
  };
}

export interface IAttemptCrosswordGameSchema {
  telegramUserName?: string;
  telegramID: number;
  startDate: Date;
  isCompleted: boolean;
  crosswordID: string;
  completedCorrectly?: boolean;
  finishDate?: Date;
  duration?: string;
  crosswordName?: string;
  userPhoto?: string;
  durationNumberMs?: number;
  firstName?: string;
  lastName?: string;
  userAnswers?: {
    row: number;
    col: number;
    addedWordArr: {
      direction: AddedWordDirection;
      value: string;
      isCorrect?: boolean;
      question: string | undefined;
    }[];
  }[];
}

export interface IGTSAttemptSchema {
  telegramUserName?: string;
  telegramID: number;
  startDate: Date;
  GTSGameID: string;
  GTSGameName: string;
  timeRemained: number;
  attemptTime: number;
  isCompleted: boolean;
  currentQuestion: number;
  answerTime: number;
  attemptQuestionStatus: {
    questionID: string;
    getAnswer: boolean;
    answerIsCorrect?: boolean;
    userAnswerSongName?: string;
    correctAnswerSongName?: string;
    bonusTime?: number;
    userAnswerArtistName?: string;
    correctAnswerArtistName?: string;
    artistAnswerIsCorrect?: boolean;
  }[];
  firstName?: string;
  lastName?: string;
  userPhoto?: string;
}

export interface IGTSGameSchema {
  name: string;
  userID: string;
  isCompleted: boolean;
  gameComplexity: number;
  // isCorrect: boolean;
  changeDate: Date;
  GTSGameObj: {
    songURL: string;
    imageURL?: string;
    correctAnswerIndex: number;
    answersArr: { text: string }[];
    secoundStep?: {
      correctAnswerIndex: number;
      secoundStepAnswerArr: {
        text: string;
        isCorrect: boolean;
      }[];
    };
  }[];
  GTSGameType: string;
}

export interface IGameDataSchema {
  chooseGameButtonData: {
    pathname: string;
    title: string;
    description: string;
    color: string;
    textSecoundStep: string;
    showFirstStepAnswer: boolean;
  }[];
}

export interface IGameRoomSchema {
  name: String;
  isStarted: string;
}

export const GTSGameTemplates = [
  {
    GTSGameType: GTSCreatedGameType.GuessThatSong,
    backgroundColor: "cyan",
    description: "Получится разгадать все мелодии за указанное время?",
    imageName: "faHeadphonesAlt",
    title: "Угадай мелодию",
    descriptionSecoundary: `Выберете игру 'Угадай мелодию'`,
    descriptionNextTask: `Следующая песня`,
    description2Step: `Угадайте группу`,
  },
  {
    GTSGameType: GTSCreatedGameType.CarAudioFinancial,
    backgroundColor: "indigo",
    description: "Определи по звуку авто, угадай его цену",
    imageName: "faCarOn",
    title: "Авто аудио визуальная викторрина",
    descriptionSecoundary: `Выберете игру 'Авто аудио визуальная викторрина'`,
    descriptionNextTask: `Следующее задание`,
    description2Step: `Это авто мы можем доставить, угадайте цену с доставкой`,
  },
];

export interface IOneExerciseTypes {
  nameRu: string;
  nameEn: string;
}

export interface IExercisesTypes {
  nameRu: string;
  nameEn: string;
}
[];

export interface ICurrentCoachStudents {
  _id: string;
  email: string;
  name: string;
}

export interface ICurrentCoachStudent {
  _id: string;
  studentsArr: {
    studentId: {
      _id: string;
      email: string;
      name: string;
    };
    addRequestId: string;
  };
}

export const exerciseTypes: IOneExerciseTypes[] = [
  { nameRu: "Бицепс", nameEn: "biceps" },
  { nameRu: "Трицепс", nameEn: "triceps" },
  { nameRu: "Грудь", nameEn: "chest" },
  { nameRu: "Ноги", nameEn: "legs" },
  { nameRu: "Плечи", nameEn: "shoulders" },
  { nameRu: "Спина", nameEn: "back" },
];

interface ICoopGameSpritesData {
  [type: string]: {
    up: number;
    down: number;
    left: number;
    right: number;
  };
}

export const coopGameSpritesData: ICoopGameSpritesData = {
  gamer: {
    up: 205,
    down: 13,
    left: 77,
    right: 141,
  },
  orc3: {
    up: 73,
    down: 5,
    left: 130,
    right: 195,
  },
};

export type ImageNames =
  | "orc3AttackImage"
  | "orc3WalkImage"
  | "orc3GetDamageImage"
  | "gamerAttackImage"
  | "gamerWalkImage"
  | "gamerGetDamageImage"
  | "rocksAndStones"
  | "roadTile"
  | "exterior"
  | "equipment";

export interface IUserInventoryObj {
  id: string;
  XChank: number;
  YChank: number;
  imageName: ImageNames;
  XSpriteCoord: number;
  YSpriteCoord: number;
  sourceX: number;
  sourceY: number;
  heigthChanks: number;
  widthChanks: number;
}

export interface IUserInventoryAndEquipmentObj {
  id: string;
  type: string | undefined;
  imageName: string | undefined;
  XSpriteCoord: number | undefined;
  YSpriteCoord: number | undefined;
  sourceXLength: number | undefined;
  sourceYLength: number | undefined;
  damage: number;
  armour: number;
  HP: number;
}

export enum conditionPatternStatus {
  Peaceful = "peaceful",
  Agressive = "agressive",
  InSeek = "inSeek",
  Rest = "rest",
  Attack = "attack",
}

export enum inventoryItemTypes {
  Armour = "armour",
  Weapon = "weapon",
  Helmet = "helmet",
  Shield = "shield",
}

export interface IInventoryItem {
  type?: inventoryItemTypes;
  name?: string;
  modelName?: string;
  id?: string;
  damage?: number;
  defense?: number;
  description?: string;

  position?: {
    top: number;
    left: number;
    xlTop: number;
    xlLeft: number;
    equipmentTop: number;
    equipmentLeft: number;
    equipmentXlTop: number;
    equipmentXlLeft: number;
  };
}

interface InventorySelectedItem {
  position: "inventory";
  index: number;
}

interface EquipmentSelectedItem {
  position: "equipment";
  type: inventoryItemTypes;
}

export type SelectedItemType = InventorySelectedItem | EquipmentSelectedItem;

export interface IPLayerStat {
  baseHP: number;
  currentHP: number;
  temporalHP: number;
  baseDamage: number;
  extraDamage: number;
  temporalDamage: number;
  baseDefence: number;
  extraDefence: number;
  temporalDefence: number;
  level: number;
  minLevelExperience: number;
  maxLevelExperience: number;
  currentExperience: number;
  levelPoints: number;
  temporalLevelPoints: number;
}

export enum StatType {
  Defence = "defence",
  Damage = "damage",
  HP = "HP",
}
export enum PointerDownType {
  Inventory = "inventory",
  Equipment = "equipment",
  LevelUp = "levelUp",
  SetStat = "setStat",
  ApplyCancelLevelUp = "applyCancelLevelUp",
}
export enum PointerUpType {
  Equipment = "equipment",
  Inventory = "inventory",
}
